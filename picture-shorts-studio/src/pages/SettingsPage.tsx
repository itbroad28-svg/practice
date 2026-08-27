import { useState } from 'react'
import { Youtube, Save, HardDrive, User, Sliders, Wand2, SettingsIcon } from 'lucide-react'
import { PageHeader } from '@/components/ui/PageHeader'
import { Tabs } from '@/components/ui/Tabs'
import { Button } from '@/components/ui/Button'
import { Toggle } from '@/components/ui/Toggle'
import { Badge } from '@/components/ui/Badge'
import { ProgressBar } from '@/components/ui/ProgressBar'
import { useToast } from '@/context/ToastContext'

const TABS = [
  { key: 'general', label: 'General', icon: SettingsIcon },
  { key: 'video', label: 'Video Defaults', icon: Sliders },
  { key: 'motion', label: 'Motion Defaults', icon: Wand2 },
  { key: 'youtube', label: 'YouTube', icon: Youtube },
  { key: 'storage', label: 'Storage', icon: HardDrive },
  { key: 'account', label: 'Account', icon: User },
]

function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <label className="mb-1.5 block text-xs font-medium text-base-300">{label}</label>
      {children}
    </div>
  )
}

export function SettingsPage() {
  const [tab, setTab] = useState('general')
  const [motionEnabled, setMotionEnabled] = useState(true)
  const { showToast } = useToast()

  return (
    <div className="space-y-5">
      <PageHeader title="Settings" description="Configure your studio defaults and preferences" />

      <div className="grid grid-cols-1 gap-5 lg:grid-cols-[220px_1fr]">
        <div className="lg:hidden">
          <Tabs active={tab} onChange={setTab} tabs={TABS} />
        </div>
        <nav className="hidden space-y-1 lg:block">
          {TABS.map((t) => (
            <button
              key={t.key}
              onClick={() => setTab(t.key)}
              className={`flex w-full items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium transition ${
                tab === t.key ? 'bg-brand-500/15 text-brand-300' : 'text-base-300 hover:bg-base-800'
              }`}
            >
              <t.icon className="h-4 w-4" /> {t.label}
            </button>
          ))}
        </nav>

        <div className="card space-y-5 p-6">
          {tab === 'general' && (
            <>
              <Field label="Studio Name">
                <input className="input" defaultValue="Picture Shorts Studio" />
              </Field>
              <Field label="Timezone">
                <select className="input">
                  <option>UTC</option>
                  <option>America/New_York</option>
                  <option>Asia/Karachi</option>
                </select>
              </Field>
              <Field label="Theme">
                <select className="input" defaultValue="dark">
                  <option value="dark">Dark (recommended)</option>
                  <option value="light">Light</option>
                </select>
              </Field>
            </>
          )}

          {tab === 'video' && (
            <>
              <Field label="Default Duration">
                <select className="input"><option>8 seconds</option><option>10 seconds</option><option>15 seconds</option></select>
              </Field>
              <Field label="Default Resolution">
                <select className="input"><option>1080 × 1920</option><option>720 × 1280</option></select>
              </Field>
              <Field label="Default Aspect Ratio">
                <select className="input"><option>9:16</option><option>1:1</option><option>16:9</option></select>
              </Field>
              <Field label="Default Transition">
                <select className="input"><option>Crossfade</option><option>Fade</option><option>Slide Left</option><option>None</option></select>
              </Field>
            </>
          )}

          {tab === 'motion' && (
            <>
              <div className="flex items-center justify-between">
                <Field label="Enable Motion by Default"><span /></Field>
                <Toggle checked={motionEnabled} onChange={setMotionEnabled} label="Enable motion by default" />
              </div>
              <Field label="Default Motion Mode">
                <select className="input"><option>Manual</option><option>Random</option><option>First 2 Images Only</option><option>All Images</option></select>
              </Field>
              <Field label="Default Effect">
                <select className="input"><option>Zoom In</option><option>Zoom Out</option><option>Pan Left</option><option>Random</option></select>
              </Field>
              <Field label="Default Intensity">
                <select className="input"><option>Low</option><option>Medium</option><option>High</option></select>
              </Field>
            </>
          )}

          {tab === 'youtube' && (
            <div className="flex flex-col items-start gap-4 rounded-xl border border-dashed border-base-700 p-6 text-center sm:items-center">
              <Youtube className="h-8 w-8 text-base-500" />
              <div>
                <p className="text-sm font-semibold text-base-100">Not Connected</p>
                <p className="text-xs text-base-400">Connect a channel to publish and schedule videos from Settings.</p>
              </div>
              <Button onClick={() => showToast('Redirecting to YouTube Channels…', 'info')}>Connect YouTube</Button>
            </div>
          )}

          {tab === 'storage' && (
            <>
              <div>
                <div className="mb-1.5 flex items-center justify-between text-xs">
                  <span className="text-base-300">Storage Used</span>
                  <span className="font-medium text-base-100">62.4 GB / 100 GB</span>
                </div>
                <ProgressBar percent={62.4} />
              </div>
              <div className="grid grid-cols-2 gap-3 text-sm sm:grid-cols-3">
                {[{ label: 'Images', value: '38.2 GB' }, { label: 'Videos', value: '21.6 GB' }, { label: 'Sounds', value: '2.6 GB' }].map((s) => (
                  <div key={s.label} className="rounded-lg border border-base-700 bg-base-800/60 p-3">
                    <p className="text-xs text-base-400">{s.label}</p>
                    <p className="mt-0.5 font-semibold text-base-100">{s.value}</p>
                  </div>
                ))}
              </div>
              <Badge tone="info">Pro Plan · 100 GB included</Badge>
            </>
          )}

          {tab === 'account' && (
            <>
              <Field label="Full Name"><input className="input" defaultValue="Alex Morgan" /></Field>
              <Field label="Email"><input className="input" defaultValue="alex.morgan@example.com" /></Field>
              <Field label="Password"><input className="input" type="password" defaultValue="••••••••••" /></Field>
            </>
          )}

          <div className="flex justify-end border-t border-base-700/60 pt-5">
            <Button onClick={() => showToast('Settings saved.')}>
              <Save className="h-4 w-4" /> Save Changes
            </Button>
          </div>
        </div>
      </div>
    </div>
  )
}
