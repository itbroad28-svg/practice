import type { SoundTrack } from '@/types'

const NAMES = [
  'Upbeat Corporate', 'Lo-fi Chill Beat', 'Cinematic Rise', 'Acoustic Morning', 'Deep House Groove',
  'Ambient Piano', 'Trap Energy', 'Summer Pop', 'Dramatic Trailer', 'Soft Ukulele',
  'Synthwave Drive', 'Relaxing Nature', 'Motivational Anthem', 'Jazz Lounge', 'Epic Orchestral',
]

function waveform(): number[] {
  return Array.from({ length: 40 }, () => Math.round(10 + Math.random() * 90))
}

export const mockSounds: SoundTrack[] = NAMES.map((name, i) => ({
  id: `snd-${(i + 1).toString().padStart(3, '0')}`,
  name,
  duration: 30 + Math.floor(Math.random() * 150),
  source: i % 3 === 0 ? 'Uploaded' : 'Licensed',
  license: i % 3 === 0 ? 'Personal Upload' : 'Royalty-Free (Studio License)',
  favorite: Math.random() > 0.8,
  waveform: waveform(),
}))
