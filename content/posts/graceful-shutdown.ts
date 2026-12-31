import type { Post } from './types'

export const gracefulShutdown: Post = {
  slug: 'graceful-shutdown-keep-alive',
  title: 'Why a graceful shutdown took 12 seconds',
  description:
    "Node's server.close() waits for any connection that was busy when it was called, and a proxy keeps those open. Three fixes that lose data, and one that doesn't.",
  date: '2026-12',
  intro: [
    '[Verified Handles](/work/verified-handles) runs as three Node processes behind Varnish. When one is restarted, it should finish the requests it has and exit, which then took about two seconds. Between 26 and 30 December 2026, 9 of 80 stops of the web processes ran to a 12-second limit instead, and the process was killed or exited with an error.',
  ],
  sections: [
    {
      heading: 'What should happen',
      blocks: [
        {
          ordered: true,
          list: [
            'systemd sends `SIGTERM`.',
            "The readiness check starts answering 503, but the app goes on serving, so that Varnish can stop sending requests before any are refused. That wait was two seconds, Varnish's probe interval. It is now 4.5, for a reason that comes at the end.",
            'The app calls `server.close()`, which takes no new connections and waits for the open ones to end.',
            'Background jobs stop, the database pools close, and the process exits 0.',
          ],
        },
        "Twelve seconds was both the app's own deadline and systemd's. Whichever ran out first, the log didn't say what the app had been waiting for.",
      ],
    },
    {
      heading: 'server.close() looks once',
      blocks: [
        'Since Node 19, `server.close()` also closes idle connections, but only those idle at the moment you call it. A connection in the middle of an answer is left alone. Once the answer has gone, the connection is idle again, and nothing goes back to close it.',
        "Varnish keeps a pool of connections to the app and reuses them. The app's keep-alive timeout is 65 seconds, longer than Varnish's 60, so that the app never closes a connection Varnish is about to use. So a connection that was busy at the wrong moment could sit idle for 65 seconds, or be used again and again. Either way the process waited for its deadline.",
        'That also explains why most stops were fine: it took a request in flight at the instant of the close. It is easy to reproduce. With 20 clients that each send the next request as soon as they are answered, a bare server on Node 24 was still waiting nine seconds after `server.close()`, when I ended the test.',
      ],
    },
    {
      heading: 'Three fixes that lose data',
      blocks: [
        {
          list: [
            "Answer with `Connection: close`. Node ends the connection after that answer and drops any request it has already taken in behind it. A client that doesn't wait for one answer before sending the next request loses the second answer.",
            'Call `closeIdleConnections()` until none are left. This is the short fix, and it cuts answers off. Node counts an answer as finished once it is written, not once it is sent, so a slow reader got 3.7 MB of a 40 MB answer. `server.close()` makes the same call once, so it can do this too.',
            'Destroy the socket as soon as it is idle. If the client has just sent another request, the kernel resets the connection. The client gets `ECONNRESET` and can lose whatever it had not yet read, including the end of its last answer.',
          ],
        },
      ],
    },
    {
      heading: 'What I did instead',
      blocks: [
        'The app follows its connections from the start and keeps a set of the answers each one is owed. During a shutdown, it ends a connection once that set is empty. This is the core of it, simplified, where `open` maps each socket to its set:',
        {
          label: 'Ending each connection once it is owed nothing',
          code: `server.prependListener('request', ({ socket }, res) => {
  const owed = open.get(socket)
  if (!owed) return
  owed.add(res)
  // 'close' comes once the answer is sent, not just written
  res.once('close', () => {
    owed.delete(res)
    if (closing && !owed.size) endOnceIdle(socket, owed)
  })
})

function endOnceIdle(socket, owed) {
  if (performance.now() >= graceEnds) return end(socket)
  // Two turns of the event loop, to read a request already here
  setImmediate(() =>
    setImmediate(() => {
      if (!owed.size) end(socket)
    })
  )
}

function end(socket) {
  if (socket.writableEnded || socket.destroyed) return
  socket.removeAllListeners('data') // the HTTP parser's
  socket.on('data', () => {}) // read and discard
  socket.resume()
  const giveUp = setTimeout(() => socket.destroy(), 500)
  socket.once('close', () => clearTimeout(giveUp))
  socket.end() // sends our FIN
}`,
        },
        'Two short limits matter here.',
        {
          list: [
            '250 ms of grace. When the listener closes, a request may have arrived but not been read. For the next 250 ms, the app gives it a chance to be read and answered before ending the connection. Without that limit, a busy client always had another request waiting and held the process to its deadline.',
            '500 ms to finish. `socket.end()` sends a FIN but leaves the reading side open. The app discards what still arrives until the client closes its side too. Nothing is left unread, so nothing is reset. A discarded request never reached the app, so it is safe to send again.',
          ],
        },
        "The app also replaces `closeIdleConnections()` with a function that does nothing before it calls `server.close()`, because of the slow reader above. Its deadline is now 11 seconds, one before systemd's, and it logs what it was still waiting for.",
      ],
    },
    {
      heading: 'The other stall',
      blocks: [
        'One of 40 stops of the third process, which runs the background jobs, also reached the limit, for a different reason. A job was reading websites one after another, up to ten seconds a request, and never asked between them whether it should stop. It now gives up the read it is on and leaves that item for the next run.',
      ],
    },
    {
      heading: 'The result',
      blocks: [
        'I rehearsed it with the built server, all three processes, under steady keep-alive traffic:',
        {
          list: [
            'Before: 12.04 seconds, exit code 1.',
            'After: 2.07 to 2.08 seconds, exit code 0. Two of those seconds are the wait for Varnish, as it was then.',
            'With 200 clients that send the next request the instant they are answered: 2.30 to 2.37 seconds, with no answer cut short.',
          ],
        },
        'The tests start a real process, send it `SIGTERM` and check the bytes each client receives. They fail on the old code.',
        'The fix went live on 31 December 2026. Late that evening, two more releases each restarted all three processes, and the logs show no stop coming near the deadline:',
        {
          list: [
            'With the two-second wait for Varnish: 2.25 seconds for the process that runs the background jobs, and 2.03 for each web process.',
            'With a 4.5-second wait: 4.55 seconds, and 4.51 for each web process.',
          ],
        },
      ],
    },
    {
      heading: 'Two seconds was too short',
      blocks: [
        'The longer wait corrects a mistake of mine. Varnish probes every two seconds, but it drops a process only when two of its last three probes have failed. That can be four seconds after `SIGTERM`. With a two-second wait, Varnish could still send a request to a process that had stopped listening, and it retries only `GET` and `HEAD`.',
        'In the three stops with the longer wait, Varnish dropped the process 3.94, 3.14 and 3.10 seconds after `SIGTERM`. Two seconds would have been too short each time. At 4.5, the closest left 0.56 seconds to spare.',
        "During that release, all 436 of its checks on the site were answered 200. The site's edge log has 1,375 requests over the same two minutes and no 5xx. The only 503s were the readiness check's own, two from each process.",
      ],
    },
  ],
}
