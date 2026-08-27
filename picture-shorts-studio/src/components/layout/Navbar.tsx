import { useNavigate } from 'react-router-dom'
import { Bell, HelpCircle, Menu, Plus, Search, ChevronDown, LogOut, User, Settings as SettingsIcon } from 'lucide-react'
import { useAppState } from '@/context/AppStateContext'
import { Dropdown } from '@/components/ui/Dropdown'
import { useToast } from '@/context/ToastContext'

export function Navbar() {
  const { setMobileNavOpen } = useAppState()
  const navigate = useNavigate()
  const { showToast } = useToast()

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center gap-3 border-b border-base-700/60 bg-base-900/85 px-4 backdrop-blur sm:px-6">
      <button
        className="rounded-lg p-2 text-base-300 hover:bg-base-800 lg:hidden"
        onClick={() => setMobileNavOpen(true)}
        aria-label="Open navigation"
      >
        <Menu className="h-5 w-5" />
      </button>

      <div className="relative hidden max-w-md flex-1 md:block">
        <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-base-400" />
        <input
          type="search"
          placeholder="Search videos, images, sounds…"
          aria-label="Search"
          className="input h-9.5 h-10 pl-9"
        />
      </div>

      <div className="flex flex-1 items-center justify-end gap-2 sm:gap-3">
        <button
          onClick={() => navigate('/create')}
          className="hidden items-center gap-1.5 rounded-lg bg-brand-600 px-3.5 py-2 text-sm font-medium text-white shadow-glow transition hover:bg-brand-500 sm:flex"
        >
          <Plus className="h-4 w-4" />
          Create Video
        </button>

        <button
          onClick={() => showToast('Help center coming soon in the full product.', 'info')}
          className="rounded-lg p-2 text-base-300 transition hover:bg-base-800 hover:text-base-50"
          aria-label="Help"
        >
          <HelpCircle className="h-5 w-5" />
        </button>

        <button
          onClick={() => showToast('You have 3 unread notifications.', 'info')}
          className="relative rounded-lg p-2 text-base-300 transition hover:bg-base-800 hover:text-base-50"
          aria-label="Notifications"
        >
          <Bell className="h-5 w-5" />
          <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-accent-pink ring-2 ring-base-900" />
        </button>

        <div className="mx-1 h-6 w-px bg-base-700" />

        <Dropdown
          trigger={
            <div className="flex items-center gap-2 rounded-lg py-1 pl-1 pr-2 hover:bg-base-800">
              <div className="flex h-8 w-8 items-center justify-center rounded-full bg-gradient-to-br from-accent-sky to-brand-600 text-xs font-bold text-white">
                AM
              </div>
              <span className="hidden text-sm font-medium text-base-100 sm:block">Alex Morgan</span>
              <ChevronDown className="hidden h-4 w-4 text-base-400 sm:block" />
            </div>
          }
          items={[
            { label: 'Profile', icon: <User className="h-4 w-4" />, onClick: () => navigate('/settings') },
            { label: 'Settings', icon: <SettingsIcon className="h-4 w-4" />, onClick: () => navigate('/settings') },
            { divider: true, label: '' },
            { label: 'Sign out', icon: <LogOut className="h-4 w-4" />, danger: true, onClick: () => showToast('Signed out (mock).', 'info') },
          ]}
        />
      </div>
    </header>
  )
}
