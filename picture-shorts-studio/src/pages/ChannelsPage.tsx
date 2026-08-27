import { useEffect, useState } from 'react'
import { Youtube, Plus, Settings2, Link2Off, Loader2, ShieldCheck } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Button } from '@/components/ui/Button'
import { Badge } from '@/components/ui/Badge'
import { Modal } from '@/components/ui/Modal'
import { EmptyState, LoadingState } from '@/components/ui/States'
import { youtubeService } from '@/services/youtubeService'
import type { YouTubeChannel } from '@/types'
import { useToast } from '@/context/ToastContext'

export function ChannelsPage() {
  const [channels, setChannels] = useState<YouTubeChannel[] | null>(null)
  const [connectOpen, setConnectOpen] = useState(false)
  const [connecting, setConnecting] = useState(false)
  const [channelName, setChannelName] = useState('')
  const { showToast } = useToast()

  useEffect(() => {
    youtubeService.list().then(setChannels)
  }, [])

  async function handleConnect() {
    setConnecting(true)
    const channel = await youtubeService.connect(channelName || 'New Channel')
    setChannels((c) => (c ? [channel, ...c] : c))
    setConnecting(false)
    setConnectOpen(false)
    setChannelName('')
    showToast(`Channel "${channel.name}" connected.`)
  }

  return (
    <div className="space-y-5">
      <PageHeader
        title="YouTube Channels"
        description="Manage the channels connected to Picture Shorts Studio"
        actions={
          <Button onClick={() => setConnectOpen(true)}>
            <Plus className="h-4 w-4" /> Connect YouTube Channel
          </Button>
        }
      />

      {channels === null && <LoadingState rows={3} />}

      {channels !== null && channels.length === 0 && (
        <EmptyState
          icon={<Youtube className="h-6 w-6" />}
          title="No YouTube channels connected."
          description="Connect a channel to publish and schedule your videos directly."
          action={{ label: 'Connect YouTube Channel', onClick: () => setConnectOpen(true) }}
        />
      )}

      {channels !== null && channels.length > 0 && (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {channels.map((c) => (
            <div key={c.id} className="card p-5">
              <div className="flex items-start gap-3">
                <div className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${c.avatarColor} text-white`}>
                  <Youtube className="h-6 w-6" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-semibold text-base-50">{c.name}</p>
                  <p className="truncate text-xs text-base-400">{c.handle}</p>
                </div>
                <Badge tone={c.status === 'Connected' ? 'success' : c.status === 'Expired' ? 'warning' : 'neutral'}>{c.status}</Badge>
              </div>

              <div className="my-4 grid grid-cols-3 gap-2 text-center">
                <div className="rounded-lg bg-base-800/60 py-2">
                  <p className="text-sm font-bold text-base-50">{c.subscribers}</p>
                  <p className="text-[11px] text-base-400">Subscribers</p>
                </div>
                <div className="rounded-lg bg-base-800/60 py-2">
                  <p className="text-sm font-bold text-base-50">{c.published}</p>
                  <p className="text-[11px] text-base-400">Published</p>
                </div>
                <div className="rounded-lg bg-base-800/60 py-2">
                  <p className="text-sm font-bold text-base-50">{c.lastUpload}</p>
                  <p className="text-[11px] text-base-400">Last Upload</p>
                </div>
              </div>

              <div className="flex gap-2">
                <Button size="sm" variant="outline" className="flex-1" onClick={() => showToast(`Managing "${c.name}" (mock).`, 'info')}>
                  Manage
                </Button>
                <Button size="sm" variant="ghost" onClick={() => showToast('Channel settings (mock).', 'info')} aria-label="Channel settings">
                  <Settings2 className="h-4 w-4" />
                </Button>
                <Button
                  size="sm"
                  variant="ghost"
                  onClick={async () => {
                    await youtubeService.disconnect(c.id)
                    setChannels((all) => (all ? all.map((x) => (x.id === c.id ? { ...x, status: 'Disconnected' } : x)) : all))
                    showToast(`Channel "${c.name}" disconnected.`, 'error')
                  }}
                  aria-label="Disconnect channel"
                >
                  <Link2Off className="h-4 w-4 text-red-400" />
                </Button>
              </div>
            </div>
          ))}
        </div>
      )}

      <Modal
        open={connectOpen}
        onClose={() => !connecting && setConnectOpen(false)}
        title="Connect YouTube Channel"
        description="Mock OAuth flow — no real Google authentication occurs."
        size="sm"
        footer={
          !connecting ? (
            <>
              <Button variant="ghost" onClick={() => setConnectOpen(false)}>
                Cancel
              </Button>
              <Button onClick={handleConnect}>Authorize & Connect</Button>
            </>
          ) : undefined
        }
      >
        {!connecting ? (
          <div className="space-y-4">
            <div className="flex items-center gap-3 rounded-xl border border-base-700 bg-base-800/60 p-3">
              <ShieldCheck className="h-8 w-8 shrink-0 text-brand-400" />
              <p className="text-xs text-base-300">
                Picture Shorts Studio requests permission to upload videos and manage your channel. This is a UI-only simulation.
              </p>
            </div>
            <label className="block text-xs font-medium text-base-300">Channel name</label>
            <input value={channelName} onChange={(e) => setChannelName(e.target.value)} placeholder="e.g. Travel Bites" className="input" />
          </div>
        ) : (
          <div className="flex flex-col items-center gap-3 py-8">
            <Loader2 className="h-8 w-8 animate-spin text-brand-400" />
            <p className="text-sm text-base-300">Connecting to YouTube…</p>
          </div>
        )}
      </Modal>
    </div>
  )
}
