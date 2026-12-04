import { ArrowRight, ChevronDown, Plus } from 'lucide-react'
import { useEffect, useRef, useState, type FormEvent } from 'react'
import { Link, NavLink, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { cn } from '@/lib/cn'
import { Composer } from '../Composer'
import { LoginFields, QUICK_ASKS, useChatCtx, useTool } from '../kit'
import { fmt, greeting, todayLabel, totals } from '../pje'
import { Thread } from '../Thread'
import { GROUPS, TOOLS } from '../tools'
import { useAskFromState } from '../useAsk'
import type { Chat } from '../useChat'
import { caps, Dial, Mark } from './brand'
import { BASE } from './config'

/* Referência: páginas de produto em titânio da Apple — barra global fina e translúcida,
   menu suspenso com colunas, tipografia leve, muito respiro e filetes de 0,5px. */

const TABS = [
  { to: '/inicio', label: 'Início' },
  { to: '/assistente', label: 'ANA' },
  { to: '/indicadores', label: 'Indicadores' },
  { to: '/prompts-tjma', label: 'Prompts' },
]

/** Barra global (tablet e computador): abas, menu "Ferramentas" em colunas e acesso ao status. */
export function TopNav({ chat }: { chat: Chat }) {
  const [open, setOpen] = useState(false)
  const { pathname } = useLocation()
  const box = useRef<HTMLDivElement>(null)
  useEffect(() => setOpen(false), [pathname])
  useEffect(() => {
    if (!open) return
    const k = (e: KeyboardEvent) => e.key === 'Escape' && setOpen(false)
    const c = (e: MouseEvent) => box.current && !box.current.contains(e.target as Node) && setOpen(false)
    window.addEventListener('keydown', k)
    window.addEventListener('mousedown', c)
    return () => { window.removeEventListener('keydown', k); window.removeEventListener('mousedown', c) }
  }, [open])
  const tab = ({ isActive }: { isActive: boolean }) =>
    cn('relative flex h-12 items-center px-1 text-[13px] tracking-[0.01em] transition-colors hover:text-ink-black', isActive ? 'text-ink-black after:absolute after:inset-x-1 after:bottom-0 after:h-px after:bg-ink-black' : 'text-slate-gray')
  return (
    <div ref={box} className="sticky top-0 z-40">
      <header className="border-b-[0.5px] border-line bg-canvas/75 backdrop-blur-2xl backdrop-saturate-150">
        <div className="mx-auto flex h-12 max-w-[1200px] items-center gap-8 px-6 lg:px-10">
          <Link to={BASE + '/inicio'} className="flex items-center gap-2"><Mark size={22} /><span className="text-[17px] font-w300 tracking-[-0.02em]">ana</span></Link>
          <nav aria-label="Principal" className="flex flex-1 items-center justify-center gap-6 lg:gap-9">
            {TABS.map((t) => <NavLink key={t.to} to={BASE + t.to} className={tab}>{t.label}</NavLink>)}
            <button onClick={() => setOpen(!open)} aria-expanded={open} className={cn('flex h-12 items-center gap-1 px-1 text-[13px] transition-colors hover:text-ink-black', open ? 'text-ink-black' : 'text-slate-gray')}>
              Ferramentas <ChevronDown size={13} strokeWidth={1.4} className={cn('transition-transform', open && 'rotate-180')} />
            </button>
          </nav>
          <span className={cn(caps, 'hidden lg:block')}>{chat.anaState === 'idle' ? todayLabel().split(',')[0] : 'ANA calculando…'}</span>
          <Link to={BASE + '/meu-status'} aria-label="Meu status"><Mark size={26} /></Link>
        </div>
      </header>
      <div className={cn('absolute inset-x-0 top-12 origin-top border-b-[0.5px] border-line bg-canvas/95 backdrop-blur-2xl transition-all duration-300', open ? 'visible translate-y-0 opacity-100' : 'invisible -translate-y-2 opacity-0')}>
        <div className="mx-auto grid max-w-[1200px] grid-cols-3 gap-10 px-6 py-10 lg:px-10">
          {(Object.keys(GROUPS) as (keyof typeof GROUPS)[]).map((g) => (
            <div key={g}>
              <p className={caps}>{GROUPS[g]}</p>
              <ul className="mt-4 flex flex-col gap-2.5">
                {TOOLS.filter((t) => t.group === g).map((t) => (
                  <li key={t.slug}><Link to={`${BASE}/${t.slug}`} className="text-[21px] leading-tight font-w300 tracking-[-0.02em] hover:text-slate-gray">{t.label}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
      {open && <div className="fixed inset-0 top-12 -z-10 bg-ink-black/10 backdrop-blur-sm" />}
    </div>
  )
}

/** Início no computador: herói em duas colunas (texto + mostrador) e mosaico de ferramentas. */
export function HomeDesk() {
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
    <div className="anim-fade">
      <section className="mx-auto grid max-w-[1200px] items-center gap-6 px-6 pt-12 lg:grid-cols-[1.05fr_1fr] lg:px-10 lg:pt-16">
        <div className="order-2 lg:order-1">
          <p className={caps}>{todayLabel()}</p>
          <h1 className="mt-4 text-[52px] leading-[1.02] lg:text-[76px]">{greeting()},<br /><em>Helena.</em></h1>
          <p className="mt-5 max-w-[460px] text-[17px] leading-relaxed font-w300 text-slate-gray">A ANA leu o PJe desta manhã. Toque numa linha para ela resumir a fila.</p>
          <ul className="mt-8 grid grid-cols-2 border-t-[0.5px] border-line">
            {rows.map((r, i) => (
              <li key={r.l} className={cn('border-b-[0.5px] border-line', i % 2 === 0 && 'border-r-[0.5px] pr-5', i % 2 === 1 && 'pl-5')}>
                <button onClick={() => ask(r.a)} className="group flex w-full flex-col py-4 text-left">
                  <span className="text-[13px] text-slate-gray group-hover:text-ink-black">{r.l}</span>
                  <span className="text-[34px] leading-tight font-w200 tracking-[-0.04em] tabular-nums">{fmt(r.n)}</span>
                </button>
              </li>
            ))}
          </ul>
          <form onSubmit={submit} className="mt-8 flex max-w-[520px] items-center gap-3 border-b-[0.5px] border-ink-black/60 pb-2">
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Pergunte à ANA" aria-label="Pergunte à ANA" className="h-11 flex-1 bg-transparent text-[20px] font-w300 outline-none placeholder:text-ash-gray" />
            <button aria-label="Enviar" className="grid size-10 place-items-center rounded-full bg-brand-600 text-on-brand transition-transform hover:scale-105"><ArrowRight size={17} strokeWidth={1.5} /></button>
          </form>
        </div>
        <div className="relative order-1 grid place-items-center lg:order-2">
          <Dial size="min(560px, 80vw)" />
          <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
            <p className="text-[56px] leading-none font-w200 tracking-[-0.05em] tabular-nums lg:text-[68px]">{fmt(totals.primeiro + totals.segundo)}</p>
            <p className={`${caps} mt-2`}>tarefas no PJe</p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-6 pt-20 pb-24 lg:px-10">
        <div className="flex items-end justify-between border-b-[0.5px] border-line pb-5">
          <h2 className="text-[40px] leading-none">Doze ferramentas. <em>Uma assistente.</em></h2>
          <span className={cn(caps, 'hidden md:block')}>{TOOLS.length} itens</span>
        </div>
        <div className="grid grid-cols-2 gap-px bg-line lg:grid-cols-4">
          {TOOLS.map((t, i) => (
            <Link key={t.slug} to={`${BASE}/${t.slug}`} className="group flex min-h-[190px] flex-col justify-between bg-canvas p-6 transition-colors hover:bg-paper-white">
              <span className="font-['Cormorant_Garamond'] text-[20px] text-ash-gray italic">{String(i + 1).padStart(2, '0')}</span>
              <span>
                <span className="block text-[22px] leading-tight font-w300 tracking-[-0.02em]">{t.label}</span>
                <span className="mt-1 block text-[13px] text-slate-gray">{t.desc}</span>
                <span className="mt-3 inline-flex items-center gap-1 text-[13px] text-ink-black opacity-0 transition-opacity group-hover:opacity-100">Abrir <ArrowRight size={13} strokeWidth={1.4} /></span>
              </span>
            </Link>
          ))}
        </div>
        <p className={cn(caps, 'mt-16 text-center')}>Sistema ANA · Tribunal de Justiça do Maranhão · ambiente de demonstração</p>
      </section>
    </div>
  )
}

const STATE = { idle: 'em repouso', thinking: 'calculando', responding: 'respondendo' }

/** ANA no computador: lista de conversas à esquerda, conversa centralizada. */
export function AssistenteDesk() {
  const chat = useChatCtx()
  useAskFromState(chat.startWith)
  return (
    <div className="grid h-[calc(100dvh-48px)] md:grid-cols-[260px_1fr] lg:grid-cols-[300px_1fr]">
      <aside className="flex min-h-0 flex-col border-r-[0.5px] border-line">
        <div className="flex items-center justify-between px-5 pt-6 pb-3">
          <span className={caps}>Conversas</span>
          <button onClick={chat.newConversation} aria-label="Nova conversa" className="grid size-8 place-items-center rounded-full border-[0.5px] border-line hover:bg-paper-white"><Plus size={15} strokeWidth={1.3} /></button>
        </div>
        <ul className="no-scrollbar flex-1 overflow-y-auto px-3">
          {chat.conversations.map((c) => (
            <li key={c.id}>
              <button onClick={() => chat.setActiveId(c.id)} className={cn('w-full rounded-[10px] px-3 py-3 text-left transition-colors', c.id === chat.activeId ? 'bg-paper-white shadow-hairline' : 'hover:bg-paper-white/60')}>
                <span className="block truncate text-[14.5px] font-w400">{c.title}</span>
                <span className="block truncate text-[12.5px] text-slate-gray">{c.preview}</span>
              </button>
            </li>
          ))}
        </ul>
      </aside>
      <section className="flex min-h-0 flex-col">
        <div className="flex items-center gap-3 border-b-[0.5px] border-line px-8 py-2">
          <Dial size={56} state={chat.anaState} className="-my-1" />
          <div className="flex-1">
            <p className="text-[17px] font-w300 tracking-[-0.01em]">{chat.active.title}</p>
            <p className="font-['Cormorant_Garamond'] text-[15px] text-slate-gray italic">ANA {STATE[chat.anaState]}</p>
          </div>
        </div>
        <div className="flex-1 overflow-y-auto">
          <Thread
            chat={chat}
            className="mx-auto max-w-[760px] px-8 pt-8 pb-10"
            empty={
              <div className="pt-10">
                <h2 className="text-[44px] leading-tight">Por onde <em>começamos?</em></h2>
                <ul className="mt-8 grid grid-cols-2 border-t-[0.5px] border-line">
                  {QUICK_ASKS.map((q, i) => (
                    <li key={q} className={cn('border-b-[0.5px] border-line', i % 2 === 0 && 'border-r-[0.5px]')}>
                      <button onClick={() => chat.send(q)} className="w-full p-5 text-left text-[16px] font-w300 hover:bg-paper-white">{q}</button>
                    </li>
                  ))}
                </ul>
              </div>
            }
          />
        </div>
        <div className="mx-auto w-full max-w-[760px] px-8 pb-6">
          <Composer onSend={(t) => chat.send(t)} disabled={chat.anaState === 'thinking'} className="rounded-[22px] border-[0.5px] shadow-popover" />
        </div>
      </section>
    </div>
  )
}

/** Ferramenta no computador: índice fixo à esquerda, conteúdo com título fino. */
export function ToolDesk() {
  const tool = useTool()
  if (!tool?.Screen) return <Navigate to={BASE + '/inicio'} replace />
  const n = TOOLS.indexOf(tool) + 1
  return (
    <div className="mx-auto grid max-w-[1200px] gap-12 px-6 py-12 md:grid-cols-[200px_1fr] lg:grid-cols-[240px_1fr] lg:px-10">
      <aside className="sticky top-20 hidden self-start md:block">
        <p className={caps}>Índice</p>
        <ol className="mt-4 flex flex-col">
          {TOOLS.map((t, i) => (
            <li key={t.slug}>
              <NavLink to={`${BASE}/${t.slug}`} className={({ isActive }) => cn('flex items-baseline gap-3 border-l-[0.5px] py-1.5 pl-4 text-[14px] transition-colors', isActive ? 'border-ink-black text-ink-black' : 'border-line text-slate-gray hover:text-ink-black')}>
                <span className="w-5 font-['Cormorant_Garamond'] text-[14px] italic">{String(i + 1).padStart(2, '0')}</span>{t.label}
              </NavLink>
            </li>
          ))}
        </ol>
      </aside>
      <article key={tool.slug} className="anim-fade min-w-0">
        <p className={caps}>{String(n).padStart(2, '0')} / {TOOLS.length}</p>
        <h1 className="mt-4 text-[48px] leading-[1.02] lg:text-[60px]">{tool.label}</h1>
        <p className="mt-3 mb-10 border-b-[0.5px] border-line pb-8 font-['Cormorant_Garamond'] text-[22px] text-slate-gray italic">{tool.desc}</p>
        <div className="max-w-[760px]"><tool.Screen /></div>
      </article>
    </div>
  )
}

/** Entrada no computador: metade em metal escovado com o mostrador, metade com o formulário. */
export function LoginDesk() {
  return (
    <div className="grid min-h-dvh lg:grid-cols-[1.15fr_1fr]">
      <div className="brushed relative flex flex-col items-center justify-center px-10 py-12">
        <div className="absolute inset-x-0 top-0 flex justify-between px-10 pt-8"><span className={caps}>TJMA</span><span className={caps}>Ti · 22</span></div>
        <Dial size="min(520px, 70vh, 80vw)" />
        <h1 className="-mt-4 text-[96px] leading-none font-w200 tracking-[-0.06em]">ana</h1>
        <p className="mt-2 font-['Cormorant_Garamond'] text-[24px] text-slate-gray italic">assistente do Tribunal de Justiça do Maranhão</p>
      </div>
      <div className="flex items-center justify-center px-10 py-16">
        <div className="w-full max-w-[380px]">
          <p className={caps}>Acesso</p>
          <h2 className="mt-3 mb-10 text-[44px] leading-none">Entrar na <em>ANA</em></h2>
          <LoginFields
            to={BASE + '/inicio'}
            labelCls={caps}
            inputCls="h-12 w-full border-0 border-b-[0.5px] border-ink-black/40 bg-transparent px-0 text-[18px] font-w300 outline-none focus:border-ink-black"
            buttonCls="rounded-full bg-brand-600 text-[15px] font-w400 tracking-[0.04em] text-on-brand hover:bg-brand-700"
          />
        </div>
      </div>
    </div>
  )
}
