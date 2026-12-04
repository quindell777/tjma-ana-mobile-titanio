import { lazy } from 'react'
import { cn } from '@/lib/cn'
import type { MarkProps } from '../brand'
import { Presence3D } from '../Presence3D'
import type { AnaState } from '../useChat'

const TitaniumScene = lazy(() => import('../scenes/TitaniumScene'))

/** Marca m6: anel de titânio com um único índice e o ponteiro em cobre. */
export function Mark({ size = 36, pulse, className }: MarkProps) {
  return (
    <svg viewBox="0 0 40 40" width={size} height={size} className={cn('shrink-0', pulse && 'motion-safe:animate-pulse', className)} aria-hidden>
      <defs>
        <linearGradient id="m6g" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#e9e8e4" />
          <stop offset=".5" stopColor="#a9a8a3" />
          <stop offset="1" stopColor="#dcdbd6" />
        </linearGradient>
      </defs>
      <circle cx="20" cy="20" r="19" fill="#1d1e21" />
      <circle cx="20" cy="20" r="16.5" fill="none" stroke="url(#m6g)" strokeWidth="2.2" />
      <line x1="20" y1="6.5" x2="20" y2="9.5" stroke="#e9e8e4" strokeWidth="1.2" />
      <line x1="20" y1="20" x2="27.5" y2="12.5" stroke="#c4642f" strokeWidth="1" strokeLinecap="round" />
      <circle cx="20" cy="20" r="1.4" fill="#e9e8e4" />
    </svg>
  )
}

export function Dial({ state, className, size }: { state?: AnaState; className?: string; size: number | string }) {
  return <Presence3D Scene={TitaniumScene} state={state} className={className} style={{ width: size, height: size }} fallback={<span className="grid size-full place-items-center"><Mark size={typeof size === "number" ? size * 0.5 : 120} /></span>} />
}

/** Rótulo em caixa alta, espaçado e miúdo. */
export const caps = 'text-[10.5px] font-w480 tracking-[0.22em] uppercase text-ash-gray'
