import type { ScheduledItem } from '@/types'
import { mockVideos } from './mockVideos'
import { mockChannels } from './mockChannels'

const scheduled = mockVideos.filter((v) => v.status === 'Scheduled').slice(0, 18)

export const mockSchedules: ScheduledItem[] = scheduled.map((v, i) => {
  const day = new Date()
  day.setDate(day.getDate() + (i % 14) - 3)
  return {
    id: `sch-${i + 1}`,
    videoId: v.id,
    videoName: v.name,
    channel: mockChannels[i % mockChannels.length].name,
    date: day.toISOString().slice(0, 10),
    time: `${(9 + (i % 10)).toString().padStart(2, '0')}:${i % 2 === 0 ? '00' : '30'}`,
    timezone: 'UTC',
    visibility: (['Public', 'Unlisted', 'Private'] as const)[i % 3],
  }
})
