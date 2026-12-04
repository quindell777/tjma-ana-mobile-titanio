import { ArrowRight } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { fmt, greeting, todayLabel, totals } from '../pje'
import { caps, Dial, Mark } from './brand'
import { BASE } from './config'

/** Início m6: o mostrador 3D guarda o número do dia; abaixo, um índice de quatro linhas. */
export function Home() {
  const navigate = useNavigate()
  const [q, setQ] = useState('')
  const ask = (text: string) => navigate(BASE + '/assistente', { state: { ask: text } })
  function submit(e: FormEvent) {
    e.preventDefault()
    if (q.trim()) ask(q.trim())
  }
  const rows = [
    { l: '1º grau', n: totals.primeiro, a: 'Resuma as tarefas do 1º grau por prioridade' },
    { l: '2º grau', n: totals.segundo, a: 'Resuma as tarefas do 2º grau por prioridade' },
    { l: 'Para assinar', n: totals.assinar, a: 'Liste os documentos aguardando minha assinatura' },
    { l: 'Minhas tarefas', n: totals.minhas, a: 'Quais são as minhas tarefas pendentes?' },
  ]
  return (
    <div className="anim-fade flex flex-col px-6">
      <header className="safe-top flex items-center justify-between pt-4">
        <span className={caps}>{todayLabel()}</span>
        <Link to={BASE + '/meu-status'} aria-label="Meu status"><Mark size={30} /></Link>
      </header>

      <h1 className="mt-8 text-[34px] leading-[1.05]">{greeting()},<br /><em>Helena.</em></h1>

      <div className="relative -mx-6 mt-2 grid place-items-center">
        <Dial size={330} />
        <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center pt-2">
          <p className="text-[46px] leading-none font-w200 tracking-[-0.05em] tabular-nums">{fmt(totals.primeiro + totals.segundo)}</p>
          <p className={`${caps} mt-2`}>tarefas no PJe</p>
        </div>
      </div>

      <ul className="border-t-[0.5px] border-line">
        {rows.map((r) => (
          <li key={r.l} className="border-b-[0.5px] border-line">
            <button onClick={() => ask(r.a)} className="flex w-full items-baseline justify-between py-4 text-left">
              <span className="text-[16px] font-w300">{r.l}</span>
              <span className="text-[22px] font-w200 tracking-[-0.03em] tabular-nums">{fmt(r.n)}</span>
            </button>
          </li>
        ))}
      </ul>

      <form onSubmit={submit} className="mt-10 flex items-center gap-3 border-b-[0.5px] border-ink-black/60 pb-2">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Pergunte à ANA" aria-label="Pergunte à ANA" className="h-10 flex-1 bg-transparent text-[18px] font-w300 outline-none placeholder:text-ash-gray" />
        <button aria-label="Enviar" className="grid size-9 place-items-center rounded-full bg-brand-600 text-on-brand"><ArrowRight size={16} strokeWidth={1.5} /></button>
      </form>
      <p className="mt-3 font-['Cormorant_Garamond'] text-[17px] text-slate-gray italic">ou abra o índice para as doze ferramentas.</p>
    </div>
  )
}
