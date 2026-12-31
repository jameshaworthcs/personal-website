import { codingAgents } from './coding-agents'
import { gracefulShutdown } from './graceful-shutdown'
import type { Post } from './types'

// Newest first
export const posts: Post[] = [gracefulShutdown, codingAgents]
