import type { SoundTrack } from '@/types'
import { mockSounds } from '@/data/mockSounds'

let sounds: SoundTrack[] = [...mockSounds]

const delay = (ms = 300) => new Promise((r) => setTimeout(r, ms))

export const soundService = {
  async list(): Promise<SoundTrack[]> {
    await delay()
    return sounds
  },
  async upload(name: string): Promise<SoundTrack> {
    await delay(600)
    const track: SoundTrack = {
      id: `snd-${Date.now()}`,
      name,
      duration: 45,
      source: 'Uploaded',
      license: 'Personal Upload',
      favorite: false,
      waveform: Array.from({ length: 40 }, () => Math.round(10 + Math.random() * 90)),
    }
    sounds = [track, ...sounds]
    return track
  },
  async remove(id: string): Promise<void> {
    await delay()
    sounds = sounds.filter((s) => s.id !== id)
  },
}
