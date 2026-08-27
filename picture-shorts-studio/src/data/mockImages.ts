import type { ImageAsset } from '@/types'
import { gradientFor } from '@/utils/placeholder'

const SOURCES: ImageAsset['source'][] = ['Upload', 'Stock Import', 'AI Generated']
const TAG_POOL = ['nature', 'city', 'people', 'food', 'travel', 'abstract', 'business', 'animals', 'tech', 'fashion']

function makeImage(i: number): ImageAsset {
  const id = `img-${(i + 1).toString().padStart(4, '0')}`
  const used = Math.random() > 0.45
  return {
    id,
    url: '',
    color: gradientFor(id),
    source: SOURCES[i % SOURCES.length],
    used,
    usageCount: used ? Math.floor(Math.random() * 6) + 1 : 0,
    favorite: Math.random() > 0.85,
    createdAt: new Date(Date.now() - Math.floor(Math.random() * 60) * 86400000).toISOString(),
    tags: [TAG_POOL[i % TAG_POOL.length], TAG_POOL[(i + 3) % TAG_POOL.length]],
  }
}

export const mockImages: ImageAsset[] = Array.from({ length: 240 }, (_, i) => makeImage(i))

export const imageLibraryTotals = {
  total: 10000,
  unused: 7500,
}
