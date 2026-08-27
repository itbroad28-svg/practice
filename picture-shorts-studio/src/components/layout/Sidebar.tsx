import { NavLink } from 'react-router-dom'
import {
  LayoutDashboard,
  Clapperboard,
  Images,
  FolderKanban,
  Music2,
  Youtube,
  CalendarClock,
  BarChart3,
  Settings,
  HelpCircle,
  ChevronsLeft,
  ChevronsRight,
  Film,
  X,
} from 'lucide-react'
import { useAppState } from '@/context/AppStateContext'

const NAV = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/create', label: 'Create Video', icon: Clapperboard },
  { to: '/images', label: 'Image Library', icon: Images },
  { to: '/videos', label: 'Video Projects', icon: FolderKanban },
  { to: '/sounds', label: 'Sound Library', icon: Music2 },
  { to: '/channels', label: 'YouTube Channels', icon: Youtube },
  { to: '/scheduler', label: 'Scheduler', icon: CalendarClock },
  { to: '/analytics', label: 'Analytics', icon: BarChart3 },
  { to: '/settings', label: 'Settings', icon: Settings },
]

export function Sidebar() {
  const { sidebarCollapsed, toggleSidebar, mobileNavOpen, setMobileNavOpen } = useAppState()

  const content = (collapsed: boolean) => (
    <div className="flex h-full flex-col">
      <div className={`flex h-16 items-center gap-2.5 px-4 ${collapsed ? 'justify-center px-0' : ''}`}>
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-brand-500 to-accent-pink shadow-glow">
          <Film className="h-5 w-5 text-white" />
        </div>
        {!collapsed && (
          <span className="truncate text-[15px] font-bold tracking-tight text-base-50">Picture Shorts Studio</span>
        )}
        <button
          className="ml-auto rounded-md p-1 text-base-400 hover:bg-base-800 hover:text-base-100 lg:hidden"
          onClick={() => setMobileNavOpen(false)}
          aria-label="Close navigation"
        >
          <X className="h-5 w-5" />
        </button>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-2.5 py-2" aria-label="Main navigation">
        {NAV.map((item) => (
          <NavLink
            key={item.to}
            to={item.to}
            onClick={() => setMobileNavOpen(false)}
            className={({ isActive }) =>
              `group flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors ${
                collapsed ? 'justify-center' : ''
              } ${
                isActive
                  ? 'bg-brand-500/15 text-brand-300'
                  : 'text-base-300 hover:bg-base-800 hover:text-base-50'
              }`
            }
            title={collapsed ? item.label : undefined}
          >
            <item.icon className="h-[18px] w-[18px] shrink-0" />
            {!collapsed && <span className="truncate">{item.label}</span>}
          </NavLink>
        ))}
      </nav>

      <div className="space-y-1 border-t border-base-700/60 px-2.5 py-3">
        <button
          className={`flex w-full items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-base-300 transition-colors hover:bg-base-800 hover:text-base-50 ${
            collapsed ? 'justify-center' : ''
          }`}
        >
          <HelpCircle className="h-[18px] w-[18px] shrink-0" />
          {!collapsed && 'Help & Support'}
        </button>
        <div className={`flex items-center gap-3 rounded-xl px-3 py-2.5 ${collapsed ? 'justify-center' : ''}`}>
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-accent-sky to-brand-600 text-xs font-bold text-white">
            AM
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-base-50">Alex Morgan</p>
              <p className="truncate text-xs text-base-400">Pro Plan</p>
            </div>
          )}
        </div>
        <button
          onClick={toggleSidebar}
          className={`hidden w-full items-center gap-3 rounded-xl px-3 py-2 text-xs font-medium text-base-400 transition-colors hover:bg-base-800 hover:text-base-100 lg:flex ${
            collapsed ? 'justify-center' : ''
          }`}
          aria-label={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? <ChevronsRight className="h-4 w-4" /> : <><ChevronsLeft className="h-4 w-4" /> Collapse</>}
        </button>
      </div>
    </div>
  )

  return (
    <>
      <aside
        className={`sticky top-0 hidden h-screen shrink-0 border-r border-base-700/60 bg-base-900 transition-all duration-200 lg:block ${
          sidebarCollapsed ? 'w-[76px]' : 'w-64'
        }`}
      >
        {content(sidebarCollapsed)}
      </aside>

      {mobileNavOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <div className="absolute inset-0 bg-black/60 animate-fade-in" onClick={() => setMobileNavOpen(false)} />
          <aside className="absolute left-0 top-0 h-full w-72 animate-slide-in-right bg-base-900 border-r border-base-700/60">
            {content(false)}
          </aside>
        </div>
      )}
    </>
  )
}
