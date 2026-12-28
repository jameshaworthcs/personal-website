'use client'

import { useSyncExternalStore } from 'react'

// Plausible skips counting when this localStorage flag is "true"
const KEY = 'plausible_ignore'
const listeners = new Set<() => void>()

function subscribe(listener: () => void) {
  listeners.add(listener)
  window.addEventListener('storage', listener)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', listener)
  }
}

function isOptedOut() {
  try {
    return window.localStorage.getItem(KEY) === 'true'
  } catch {
    return false
  }
}

export function AnalyticsOptOut() {
  const optedOut = useSyncExternalStore(subscribe, isOptedOut, () => null)

  function toggle() {
    try {
      if (optedOut) {
        window.localStorage.removeItem(KEY)
      } else {
        window.localStorage.setItem(KEY, 'true')
      }
    } catch {
      return
    }
    listeners.forEach((listener) => listener())
  }

  return (
    <div className="max-w-[56ch] rounded-lg border bg-card p-5">
      {/* The script that counts visits can't run either */}
      <p className="hidden text-base noscript:block">
        JavaScript is off, so your visits are not counted.
      </p>
      <p role="status" className="mb-4 text-base noscript:hidden">
        {optedOut === null
          ? 'Checking this browser’s setting…'
          : optedOut
            ? 'Your visits from this browser are not counted.'
            : 'Your visits from this browser are counted.'}
      </p>
      <button
        type="button"
        onClick={toggle}
        disabled={optedOut === null}
        className="min-h-11 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground transition-colors duration-150 ease-out hover:bg-primary/90 disabled:opacity-50 noscript:hidden"
      >
        {optedOut ? 'Count my visits again' : 'Stop counting my visits'}
      </button>
    </div>
  )
}
