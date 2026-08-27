import type { ImageAsset } from '@/types'
import { mockImages } from '@/data/mockImages'

// NOTE: This service returns mock data with a simulated network delay.
// Replace the bodies below with real API calls (e.g. fetch('/api/images')) when the backend is ready.

let images: ImageAsset[] = [...mockImages]

const delay = (ms = 300) => new Promise((r) => setTimeout(r, ms))

export const imageService = {
  async list(): Promise<ImageAsset[]> {
    await delay()
    return images
  },
  async upload(count: number): Promise<ImageAsset[]> {
    await delay(700)
    const newOnes: ImageAsset[] = Array.from({ length: count }, (_, i) => ({
      id: `img-new-${Date.now()}-${i}`,
      url: '',
      color: 'from-brand-500 to-accent-teal',
      source: 'Upload',
      used: false,
      usageCount: 0,
      favorite: false,
      createdAt: new Date().toISOString(),
      tags: ['new'],
    }))
    images = [...newOnes, ...images]
    return newOnes
  },
  async remove(ids: string[]): Promise<void> {
    await delay()
    images = images.filter((img) => !ids.includes(img.id))
  },
  async setUsed(ids: string[], used: boolean): Promise<void> {
    await delay()
    images = images.map((img) => (ids.includes(img.id) ? { ...img, used } : img))
  },
  async setFavorite(ids: string[], favorite: boolean): Promise<void> {
    await delay()
    images = images.map((img) => (ids.includes(img.id) ? { ...img, favorite } : img))
  },
}
