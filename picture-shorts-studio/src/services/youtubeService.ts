import type { YouTubeChannel } from '@/types'
import { mockChannels } from '@/data/mockChannels'

// UI-only mock. Real implementation should perform OAuth 2.0 with the YouTube Data API
// and persist tokens server-side — never in the frontend.

let channels: YouTubeChannel[] = [...mockChannels]

const delay = (ms = 300) => new Promise((r) => setTimeout(r, ms))

export const youtubeService = {
  async list(): Promise<YouTubeChannel[]> {
    await delay()
    return channels
  },
  async connect(name: string): Promise<YouTubeChannel> {
    await delay(1400)
    const channel: YouTubeChannel = {
      id: `ch-${Date.now()}`,
      name,
      handle: `@${name.toLowerCase().replace(/\s+/g, '')}`,
      avatarColor: 'from-brand-500 to-accent-teal',
      status: 'Connected',
      subscribers: '0',
      published: 0,
      lastUpload: 'Never',
    }
    channels = [channel, ...channels]
    return channel
  },
  async disconnect(id: string): Promise<void> {
    await delay()
    channels = channels.map((c) => (c.id === id ? { ...c, status: 'Disconnected' } : c))
  },
}
