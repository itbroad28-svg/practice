import type { ReactNode } from 'react'

export function Thumb({
  gradient,
  className = '',
  children,
  rounded = 'rounded-xl',
}: {
  gradient: string
  className?: string
  children?: ReactNode
  rounded?: string
}) {
  return (
    <div className={`relative flex items-center justify-center overflow-hidden bg-gradient-to-br ${gradient} ${rounded} ${className}`}>
      <div className="absolute inset-0 bg-black/10" />
      {children}
    </div>
  )
}
