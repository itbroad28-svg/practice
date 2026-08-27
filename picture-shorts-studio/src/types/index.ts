export type VideoStatus = 'Draft' | 'Rendering' | 'Ready' | 'Scheduled' | 'Published' | 'Failed'

export interface ImageAsset {
  id: string
  url: string
  color: string
  source: 'Upload' | 'Stock Import' | 'AI Generated'
  used: boolean
  usageCount: number
  favorite: boolean
  createdAt: string
  tags: string[]
}

export type MotionEffect =
  | 'Zoom In'
  | 'Zoom Out'
  | 'Pan Left'
  | 'Pan Right'
  | 'Pan Up'
  | 'Pan Down'
  | 'None'
  | 'Random'

export type MotionMode = 'Manual' | 'Random' | 'First 2 Images Only' | 'All Images'
export type MotionIntensity = 'Low' | 'Medium' | 'High'
export type TransitionType = 'None' | 'Fade' | 'Crossfade' | 'Slide Left' | 'Slide Right' | 'Smooth'

export interface VideoImageSlot {
  image: ImageAsset | null
  effect: MotionEffect
}

export interface VideoProject {
  id: string
  name: string
  thumbnail: string
  color: string
  images: number
  duration: number
  status: VideoStatus
  channel: string | null
  createdAt: string
  aspectRatio: string
  resolution: string
}

export interface SoundTrack {
  id: string
  name: string
  duration: number
  source: 'Uploaded' | 'Licensed'
  license: string
  favorite: boolean
  waveform: number[]
}

export interface YouTubeChannel {
  id: string
  name: string
  handle: string
  avatarColor: string
  status: 'Connected' | 'Disconnected' | 'Expired'
  subscribers: string
  published: number
  lastUpload: string
}

export interface ScheduledItem {
  id: string
  videoId: string
  videoName: string
  channel: string
  date: string
  time: string
  timezone: string
  visibility: 'Public' | 'Unlisted' | 'Private'
}

export interface AnalyticsPoint {
  label: string
  views: number
  subscribers: number
  watchTime: number
}

export interface DashboardStat {
  label: string
  value: string
  trend: number
  trendLabel: string
  icon: string
}
