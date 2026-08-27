export function Slider({
  value,
  onChange,
  min = 0,
  max = 100,
  step = 1,
  label,
  valueLabel,
}: {
  value: number
  onChange: (v: number) => void
  min?: number
  max?: number
  step?: number
  label?: string
  valueLabel?: string
}) {
  const pct = ((value - min) / (max - min)) * 100
  return (
    <div className="w-full">
      {(label || valueLabel) && (
        <div className="mb-2 flex items-center justify-between text-xs">
          {label && <span className="text-base-300">{label}</span>}
          {valueLabel && <span className="font-medium text-base-100">{valueLabel}</span>}
        </div>
      )}
      <input
        type="range"
        aria-label={label}
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-base-700 accent-brand-500"
        style={{
          background: `linear-gradient(to right, #7c4dff ${pct}%, #232838 ${pct}%)`,
        }}
      />
    </div>
  )
}
