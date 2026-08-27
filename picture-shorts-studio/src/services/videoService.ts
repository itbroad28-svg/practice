import type { VideoProject, VideoImageSlot, TransitionType, MotionMode, MotionIntensity } from '@/types'
import { mockVideos } from '@/data/mockVideos'
import { gradientFor } from '@/utils/placeholder'

// Mock service layer. Swap these functions for real API/backend calls later
// (e.g. POST /api/videos/generate) — the calling components only depend on this contract.

let videos: VideoProject[] = [...mockVideos]

const delay = (ms = 300) => new Promise((r) => setTimeout(r, ms))

export interface GenerateVideoConfig {
  slots: VideoImageSlot[]
  motionEnabled: boolean
  motionMode: MotionMode
  intensity: MotionIntensity
  transition: TransitionType
  transitionDuration: number
  soundId: string | null
  soundVolume: number
}

export const GENERATION_STEPS = [
  'Preparing images',
  'Creating timeline',
  'Applying motion',
  'Adding sound',
  'Rendering video',
  'Finalizing',
]

export const videoService = {
  async list(): Promise<VideoProject[]> {
    await delay()
    return videos
  },
  async remove(id: string): Promise<void> {
    await delay()
    videos = videos.filter((v) => v.id !== id)
  },
  async duplicate(id: string): Promise<VideoProject | null> {
    await delay()
    const original = videos.find((v) => v.id === id)
    if (!original) return null
    const copy: VideoProject = {
      ...original,
      id: `vid-${Date.now()}`,
      name: `${original.name} (Copy)`,
      status: 'Draft',
      createdAt: new Date().toISOString(),
    }
    videos = [copy, ...videos]
    return copy
  },
  async generate(
    config: GenerateVideoConfig,
    onProgress: (step: number, percent: number) => void,
  ): Promise<VideoProject> {
    for (let i = 0; i < GENERATION_STEPS.length; i++) {
      for (let p = 0; p <= 100; p += 20) {
        onProgress(i, p)
        await delay(120)
      }
    }
    const id = `vid-${Date.now()}`
    const project: VideoProject = {
      id,
      name: `Untitled Video ${videos.length + 1}`,
      thumbnail: '',
      color: gradientFor(id),
      images: config.slots.filter((s) => s.image).length,
      duration: 8,
      status: 'Ready',
      channel: null,
      createdAt: new Date().toISOString(),
      aspectRatio: '9:16',
      resolution: '1080x1920',
    }
    videos = [project, ...videos]
    return project
  },
}
