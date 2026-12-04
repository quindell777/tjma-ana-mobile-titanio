import { X } from 'lucide-react'
import { Link, Navigate } from 'react-router-dom'
import { useTool } from '../kit'
import { TOOLS } from '../tools'
import { caps } from './brand'
import { BASE } from './config'

/** Ferramenta m6: número de índice, título fino, fechar volta ao mostrador. */
export function ToolPage() {
  const tool = useTool()
  if (!tool?.Screen) return <Navigate to={BASE + '/inicio'} replace />
  const n = TOOLS.indexOf(tool) + 1
  return (
    <div className="anim-fade flex flex-col px-6 pb-6">
      <div className="safe-top sticky top-0 z-30 -mx-6 flex items-center justify-between bg-canvas/90 px-6 py-3 backdrop-blur-xl">
        <span className={caps}>{String(n).padStart(2, '0')} / {TOOLS.length}</span>
        <Link to={BASE + '/inicio'} aria-label="Fechar" className="grid size-9 place-items-center rounded-full border-[0.5px] border-line"><X size={16} strokeWidth={1.3} /></Link>
      </div>
      <h1 className="mt-6 text-[38px] leading-[1.02]">{tool.label}</h1>
      <p className="mt-2 mb-8 font-['Cormorant_Garamond'] text-[19px] text-slate-gray italic">{tool.desc}</p>
      <tool.Screen />
    </div>
  )
}
