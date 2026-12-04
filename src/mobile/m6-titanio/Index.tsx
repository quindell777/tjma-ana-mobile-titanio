import { X } from 'lucide-react'
import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { cn } from '@/lib/cn'
import { TOOLS } from '../tools'
import { caps } from './brand'
import { BASE } from './config'

/** Índice em tela cheia: as 12 ferramentas numeradas, em tipografia fina. */
export function Index({ open, onClose }: { open: boolean; onClose: () => void }) {
  useEffect(() => {
    if (!open) return
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', k)
    return () => window.removeEventListener('keydown', k)
  }, [open, onClose])
  return (
    <div
      role="dialog"
      aria-label="Índice de ferramentas"
      aria-hidden={!open}
      className={cn('fixed inset-0 z-50 mx-auto flex max-w-[440px] flex-col bg-canvas/97 backdrop-blur-xl transition-opacity duration-300', open ? 'opacity-100' : 'pointer-events-none opacity-0')}
    >
      <div className="safe-top flex items-center justify-between px-6 pt-4">
        <span className={caps}>Índice</span>
        <button onClick={onClose} aria-label="Fechar índice" className="grid size-10 place-items-center rounded-full border-[0.5px] border-line"><X size={17} strokeWidth={1.3} /></button>
      </div>
      <ol className="no-scrollbar flex-1 overflow-y-auto px-6 pt-6 pb-10">
        {TOOLS.map((t, i) => (
          <li key={t.slug} className={cn('border-b-[0.5px] border-line transition-all duration-500', open ? 'translate-y-0 opacity-100' : 'translate-y-2 opacity-0')} style={{ transitionDelay: open ? `${i * 25}ms` : '0ms' }}>
            <Link to={`${BASE}/${t.slug}`} onClick={onClose} className="group flex items-baseline gap-4 py-3.5">
              <span className="w-7 font-['Cormorant_Garamond'] text-[17px] text-ash-gray italic tabular-nums">{String(i + 1).padStart(2, '0')}</span>
              <span className="flex-1 text-[24px] leading-tight font-w300 tracking-[-0.03em] group-active:text-slate-gray">{t.label}</span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  )
}
