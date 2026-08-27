import type { YouTubeChannel } from '@/types'

export const mockChannels: YouTubeChannel[] = [
  {
    id: 'ch-1',
    name: 'English Learning Shorts',
    handle: '@englishlearningshorts',
    avatarColor: 'from-brand-500 to-accent-pink',
    status: 'Connected',
    subscribers: '25.4K',
    published: 180,
    lastUpload: 'Today',
  },
  {
    id: 'ch-2',
    name: 'Daily Motivation',
    handle: '@dailymotivation.clips',
    avatarColor: 'from-accent-amber to-accent-rose',
    status: 'Connected',
    subscribers: '112K',
    published: 342,
    lastUpload: 'Yesterday',
  },
  {
    id: 'ch-3',
    name: 'Travel Bites',
    handle: '@travelbites.shorts',
    avatarColor: 'from-accent-sky to-brand-600',
    status: 'Connected',
    subscribers: '8.9K',
    published: 76,
    lastUpload: '3 days ago',
  },
  {
    id: 'ch-4',
    name: 'Urban Explorer',
    handle: '@urbanexplorer',
    avatarColor: 'from-accent-teal to-brand-500',
    status: 'Expired',
    subscribers: '3.2K',
    published: 21,
    lastUpload: '2 weeks ago',
  },
]
