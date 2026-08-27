import type { VideoProject, VideoStatus } from '@/types'
import { gradientFor } from '@/utils/placeholder'

const NAMES = [
  'Sunset Beach Vibes', 'Top 5 City Escapes', 'Morning Coffee Ritual', 'Street Food Tour',
  'Mountain Hike Recap', 'Fashion Week Highlights', 'Minimalist Desk Setup', 'Dog Park Diaries',
  'Neon Nights Downtown', 'Cozy Autumn Reads', 'Fitness Motivation Reel', 'Studio Apartment Tour',
  'Weekend Road Trip', 'Plant Care Tips', 'Latte Art Masterclass', 'Skyline Timelapse',
  'Vintage Car Show', 'Garden Bloom Season', 'Night Market Walk', 'Desert Adventure',
]

const CHANNELS = ['English Learning Shorts', 'Daily Motivation', 'Travel Bites', 'Urban Explorer', null]
const STATUSES: VideoStatus[] = ['Rendering', 'Ready', 'Scheduled', 'Published', 'Failed', 'Draft']

function makeVideo(i: number): VideoProject {
  const id = `vid-${(i + 1).toString().padStart(4, '0')}`
  const status = STATUSES[i % STATUSES.length]
  return {
    id,
    name: NAMES[i % NAMES.length] + (i >= NAMES.length ? ` #${Math.floor(i / NAMES.length) + 1}` : ''),
    thumbnail: '',
    color: gradientFor(id),
    images: 5,
    duration: 8,
    status,
    channel: status === 'Published' || status === 'Scheduled' ? CHANNELS[i % (CHANNELS.length - 1)] : (Math.random() > 0.5 ? CHANNELS[i % CHANNELS.length] : null),
    createdAt: new Date(Date.now() - i * 5 * 3600000).toISOString(),
    aspectRatio: '9:16',
    resolution: '1080x1920',
  }
}

export const mockVideos: VideoProject[] = Array.from({ length: 64 }, (_, i) => makeVideo(i))

export const dashboardStats = {
  totalImages: 10000,
  unusedImages: 7500,
  videosGenerated: 500,
  videosToday: 24,
  scheduled: 40,
  published: 460,
}

export const weeklyActivity = [
  { label: 'Mon', value: 62 },
  { label: 'Tue', value: 78 },
  { label: 'Wed', value: 54 },
  { label: 'Thu', value: 91 },
  { label: 'Fri', value: 103 },
  { label: 'Sat', value: 68 },
  { label: 'Sun', value: 84 },
]
