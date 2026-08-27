import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Images, ImageOff, Clapperboard, Zap, CalendarClock, CheckCircle2,
  Upload, FolderInput, Music2, Youtube, Play, MoreHorizontal, Eye, Pencil, Trash2, Share2,
} from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { StatCard } from '@/components/dashboard/StatCard'
import { BarChart } from '@/components/dashboard/BarChart'
import { StatusBadge } from '@/components/ui/Badge'
import { Thumb } from '@/components/ui/Thumb'
import { Dropdown } from '@/components/ui/Dropdown'
import { Button } from '@/components/ui/Button'
import { LoadingState, EmptyState } from '@/components/ui/States'
import { videoService } from '@/services/videoService'
import { dashboardStats, weeklyActivity } from '@/data/mockVideos'
import type { VideoProject } from '@/types'
import { formatDuration, timeAgo } from '@/utils/placeholder'
import { useToast } from '@/context/ToastContext'

const STATS = [
  { key: 'totalImages', label: 'Total Images', icon: Images, trend: 8.2, trendLabel: 'vs last 30 days', accent: 'brand' as const },
  { key: 'unusedImages', label: 'Unused Images', icon: ImageOff, trend: -3.1, trendLabel: 'vs last 30 days', accent: 'sky' as const },
  { key: 'videosGenerated', label: 'Videos Generated', icon: Clapperboard, trend: 14.6, trendLabel: 'vs last 30 days', accent: 'teal' as const },
  { key: 'videosToday', label: 'Videos Today', icon: Zap, trend: 22.0, trendLabel: 'vs yesterday', accent: 'amber' as const },
  { key: 'scheduled', label: 'Scheduled Videos', icon: CalendarClock, trend: 5.4, trendLabel: 'vs last week', accent: 'pink' as const },
  { key: 'published', label: 'Published Videos', icon: CheckCircle2, trend: 9.7, trendLabel: 'vs last 30 days', accent: 'brand' as const },
]

const QUICK_ACTIONS = [
  { label: 'Create New Video', description: 'Turn 5 images into a short', icon: Clapperboard, to: '/create' },
  { label: 'Upload Images', description: 'Add new images to your library', icon: Upload, to: '/images' },
  { label: 'Import Images', description: 'Bulk import from a source', icon: FolderInput, to: '/images' },
  { label: 'Manage Sounds', description: 'Browse the sound library', icon: Music2, to: '/sounds' },
  { label: 'Connect YouTube', description: 'Link another channel', icon: Youtube, to: '/channels' },
]

export function DashboardPage() {
  const [videos, setVideos] = useState<VideoProject[] | null>(null)
  const navigate = useNavigate()
  const { showToast } = useToast()

  useEffect(() => {
    videoService.list().then((v) => setVideos(v.slice(0, 6)))
  }, [])

  const statValues: Record<string, string> = {
    totalImages: dashboardStats.totalImages.toLocaleString(),
    unusedImages: dashboardStats.unusedImages.toLocaleString(),
    videosGenerated: dashboardStats.videosGenerated.toLocaleString(),
    videosToday: String(dashboardStats.videosToday),
    scheduled: String(dashboardStats.scheduled),
    published: String(dashboardStats.published),
  }

  return (
    <div className="space-y-6">
      <PageHeader
        title="Dashboard"
        description="Overview of your image-to-video pipeline"
        actions={
          <Button onClick={() => navigate('/create')}>
            <Clapperboard className="h-4 w-4" /> Create Video
          </Button>
        }
      />

      <div className="grid grid-cols-2 gap-4 lg:grid-cols-3 xl:grid-cols-6">
        {STATS.map((s) => (
          <StatCard key={s.key} label={s.label} value={statValues[s.key]} trend={s.trend} trendLabel={s.trendLabel} icon={s.icon} accent={s.accent} />
        ))}
      </div>

      <div className="grid grid-cols-1 gap-4 lg:grid-cols-3">
        <div className="card p-5 lg:col-span-2">
          <div className="mb-4 flex items-center justify-between">
            <div>
              <h2 className="text-sm font-semibold text-base-50">Videos Generated</h2>
              <p className="text-xs text-base-400">Last 7 days</p>
            </div>
            <span className="text-xs font-medium text-base-400">Total: {weeklyActivity.reduce((a, b) => a + b.value, 0)}</span>
          </div>
          <BarChart data={weeklyActivity} />
        </div>

        <div className="card p-5">
          <h2 className="mb-4 text-sm font-semibold text-base-50">Upload Activity</h2>
          <ul className="space-y-4">
            {[
              { label: '48 images uploaded', time: '12 minutes ago', color: 'bg-brand-500' },
              { label: 'Video "Sunset Beach Vibes" rendered', time: '38 minutes ago', color: 'bg-accent-teal' },
              { label: '12 images imported from stock', time: '1 hour ago', color: 'bg-accent-sky' },
              { label: 'Video scheduled to English Learning Shorts', time: '2 hours ago', color: 'bg-accent-amber' },
              { label: 'Sound track "Lo-fi Chill Beat" uploaded', time: '4 hours ago', color: 'bg-accent-pink' },
            ].map((item, i) => (
              <li key={i} className="flex items-start gap-3">
                <span className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${item.color}`} />
                <div className="min-w-0">
                  <p className="truncate text-sm text-base-100">{item.label}</p>
                  <p className="text-xs text-base-500">{item.time}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="card p-5">
        <div className="mb-4 flex items-center justify-between">
          <h2 className="text-sm font-semibold text-base-50">Recent Video Jobs</h2>
          <Button variant="ghost" size="sm" onClick={() => navigate('/videos')}>
            View all
          </Button>
        </div>

        {videos === null && <LoadingState rows={5} />}
        {videos !== null && videos.length === 0 && (
          <EmptyState title="No videos generated yet." description="Create your first video to see it here." action={{ label: 'Create Video', onClick: () => navigate('/create') }} />
        )}
        {videos !== null && videos.length > 0 && (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[720px] text-left text-sm">
              <thead>
                <tr className="border-b border-base-700/60 text-xs uppercase tracking-wide text-base-500">
                  <th className="pb-3 font-medium">Video</th>
                  <th className="pb-3 font-medium">Images</th>
                  <th className="pb-3 font-medium">Duration</th>
                  <th className="pb-3 font-medium">Status</th>
                  <th className="pb-3 font-medium">Channel</th>
                  <th className="pb-3 font-medium">Created</th>
                  <th className="pb-3 font-medium text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-base-800">
                {videos.map((v) => (
                  <tr key={v.id} className="group">
                    <td className="py-3 pr-4">
                      <div className="flex items-center gap-3">
                        <Thumb gradient={v.color} className="h-11 w-8 shrink-0">
                          <Play className="h-3.5 w-3.5 text-white/80" />
                        </Thumb>
                        <span className="max-w-[180px] truncate font-medium text-base-100">{v.name}</span>
                      </div>
                    </td>
                    <td className="py-3 pr-4 text-base-300">{v.images}</td>
                    <td className="py-3 pr-4 text-base-300">{formatDuration(v.duration)}</td>
                    <td className="py-3 pr-4">
                      <StatusBadge status={v.status} />
                    </td>
                    <td className="py-3 pr-4 text-base-300">{v.channel ?? '—'}</td>
                    <td className="py-3 pr-4 text-base-400">{timeAgo(v.createdAt)}</td>
                    <td className="py-3 text-right">
                      <Dropdown
                        trigger={
                          <span className="rounded-lg p-1.5 text-base-400 hover:bg-base-800 hover:text-base-100">
                            <MoreHorizontal className="h-4 w-4" />
                          </span>
                        }
                        items={[
                          { label: 'Preview', icon: <Eye className="h-4 w-4" />, onClick: () => showToast(`Previewing "${v.name}"`, 'info') },
                          { label: 'Edit', icon: <Pencil className="h-4 w-4" />, onClick: () => navigate('/create') },
                          { label: 'Share', icon: <Share2 className="h-4 w-4" />, onClick: () => showToast('Share link copied (mock).') },
                          { divider: true, label: '' },
                          { label: 'Delete', icon: <Trash2 className="h-4 w-4" />, danger: true, onClick: () => showToast('Video deleted.', 'error') },
                        ]}
                      />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <div>
        <h2 className="mb-3 text-sm font-semibold text-base-50">Quick Actions</h2>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {QUICK_ACTIONS.map((a) => (
            <button
              key={a.label}
              onClick={() => navigate(a.to)}
              className="card group flex flex-col items-start gap-3 p-4 text-left transition hover:border-brand-500/50 hover:bg-base-800"
            >
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-brand-500/15 text-brand-300 transition group-hover:bg-brand-500 group-hover:text-white">
                <a.icon className="h-4.5 w-4.5" />
              </div>
              <div>
                <p className="text-sm font-semibold text-base-50">{a.label}</p>
                <p className="mt-0.5 text-xs text-base-400">{a.description}</p>
              </div>
            </button>
          ))}
        </div>
      </div>
    </div>
  )
}
