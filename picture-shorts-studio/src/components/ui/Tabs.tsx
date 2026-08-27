export function Tabs({
  tabs,
  active,
  onChange,
}: {
  tabs: { key: string; label: string; count?: number }[]
  active: string
  onChange: (key: string) => void
}) {
  return (
    <div role="tablist" className="flex items-center gap-1 overflow-x-auto rounded-xl bg-base-850 p-1 border border-base-700/60">
      {tabs.map((tab) => (
        <button
          key={tab.key}
          role="tab"
          aria-selected={active === tab.key}
          onClick={() => onChange(tab.key)}
          className={`flex items-center gap-1.5 whitespace-nowrap rounded-lg px-3.5 py-1.5 text-sm font-medium transition-colors ${
            active === tab.key ? 'bg-brand-600 text-white' : 'text-base-300 hover:bg-base-800 hover:text-base-100'
          }`}
        >
          {tab.label}
          {tab.count !== undefined && (
            <span className={`text-xs ${active === tab.key ? 'text-brand-100' : 'text-base-400'}`}>{tab.count}</span>
          )}
        </button>
      ))}
    </div>
  )
}
