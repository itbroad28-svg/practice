import { useEffect, useMemo, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Play, MoreHorizontal, Eye, Pencil, Copy, CalendarClock, Trash2 } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Tabs } from '@/components/ui/Tabs'
import { Button } from '@/components/ui/Button'
import { StatusBadge } from '@/components/ui/Badge'
import { Thumb } from '@/components/ui/Thumb'
import { Dropdown } from '@/components/ui/Dropdown'
import { LoadingState, EmptyState } from '@/components/ui/States'
import { videoService } from '@/services/videoService'
import type { VideoProject, VideoStatus } from '@/types'
import { formatDuration, timeAgo } from '@/utils/placeholder'
import { useToast } from '@/context/ToastContext'

const TABS: { key: string; label: string; status?: VideoStatus }[] = [
  { key: 'all', label: 'All' },
  { key: 'Draft', label: 'Drafts', status: 'Draft' },
  { key: 'Rendering', label: 'Rendering', status: 'Rendering' },
  { key: 'Ready', label: 'Ready', status: 'Ready' },
  { key: 'Scheduled', label: 'Scheduled', status: 'Scheduled' },
  { key: 'Published', label: 'Published', status: 'Published' },
  { key: 'Failed', label: 'Failed', status: 'Failed' },
]

export function VideoProjectsPage() {
  const [videos, setVideos] = useState<VideoProject[] | null>(null)
  const [tab, setTab] = useState('all')
  const navigate = useNavigate()
  const { showToast } = useToast()

  useEffect(() => {
    videoService.list().then(setVideos)
  }, [])

  const filtered = useMemo(() => {
    if (!videos) return []
    if (tab === 'all') return videos
    return videos.filter((v) => v.status === tab)
  }, [videos, tab])

  async function handleDelete(id: string) {
    await videoService.remove(id)
    setVideos((v) => (v ? v.filter((x) => x.id !== id) : v))
    showToast('Video project deleted.', 'error')
  }

  async function handleDuplicate(id: string) {
    const copy = await videoService.duplicate(id)
    if (copy) {
      setVideos((v) => (v ? [copy, ...v] : v))
      showToast('Video duplicated as draft.')
    }
  }

  return (
    <div className="space-y-5">
      <PageHeader
        title="Video Projects"
        description="All generated videos across your workspace"
        actions={
          <Button onClick={() => navigate('/create')}>
            <Play className="h-4 w-4" /> Create Video
          </Button>
        }
      />

      <Tabs
        active={tab}
        onChange={setTab}
        tabs={TABS.map((t) => ({ key: t.key, label: t.label, count: t.key === 'all' ? videos?.length ?? 0 : videos?.filter((v) => v.status === t.status).length ?? 0 }))}
      />

      {videos === null && <LoadingState rows={6} />}

      {videos !== null && filtered.length === 0 && (
        <EmptyState title="No videos in this view." description="Videos you create will show up here." action={{ label: 'Create Video', onClick: () => navigate('/create') }} />
      )}

      {videos !== null && filtered.length > 0 && (
        <div className="card overflow-x-auto p-0">
          <table className="w-full min-w-[760px] text-left text-sm">
            <thead>
              <tr className="border-b border-base-700/60 text-xs uppercase tracking-wide text-base-500">
                <th className="px-5 py-3 font-medium">Video</th>
                <th className="px-5 py-3 font-medium">Duration</th>
                <th className="px-5 py-3 font-medium">Images</th>
                <th className="px-5 py-3 font-medium">Status</th>
                <th className="px-5 py-3 font-medium">Channel</th>
                <th className="px-5 py-3 font-medium">Created</th>
                <th className="px-5 py-3 font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-base-800">
              {filtered.map((v) => (
                <tr key={v.id} className="transition hover:bg-base-800/40">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <Thumb gradient={v.color} className="h-11 w-8 shrink-0">
                        <Play className="h-3.5 w-3.5 text-white/80" />
                      </Thumb>
                      <span className="max-w-[220px] truncate font-medium text-base-100">{v.name}</span>
                    </div>
                  </td>
                  <td className="px-5 py-3 text-base-300">{formatDuration(v.duration)}</td>
                  <td className="px-5 py-3 text-base-300">{v.images}</td>
                  <td className="px-5 py-3">
                    <StatusBadge status={v.status} />
                  </td>
                  <td className="px-5 py-3 text-base-300">{v.channel ?? '—'}</td>
                  <td className="px-5 py-3 text-base-400">{timeAgo(v.createdAt)}</td>
                  <td className="px-5 py-3 text-right">
                    <Dropdown
                      trigger={
                        <span className="rounded-lg p-1.5 text-base-400 hover:bg-base-700 hover:text-base-100">
                          <MoreHorizontal className="h-4 w-4" />
                        </span>
                      }
                      items={[
                        { label: 'Preview', icon: <Eye className="h-4 w-4" />, onClick: () => showToast(`Previewing "${v.name}"`, 'info') },
                        { label: 'Edit', icon: <Pencil className="h-4 w-4" />, onClick: () => navigate('/create') },
                        { label: 'Duplicate', icon: <Copy className="h-4 w-4" />, onClick: () => handleDuplicate(v.id) },
                        { label: 'Schedule', icon: <CalendarClock className="h-4 w-4" />, onClick: () => navigate('/scheduler') },
                        { divider: true, label: '' },
                        { label: 'Delete', icon: <Trash2 className="h-4 w-4" />, danger: true, onClick: () => handleDelete(v.id) },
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
  )
}
