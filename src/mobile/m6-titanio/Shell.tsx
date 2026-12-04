import { useCallback, useState } from 'react'
import { NavLink, Outlet } from 'react-router-dom'
import { cn } from '@/lib/cn'
import { MarkContext, useThemeClass } from '../brand'
import { fixedCol, Frame } from '../Frame'
import { useChat } from '../useChat'
import { useWide } from '../useMedia'
import { TopNav } from './Desk'
import { Mark } from './brand'
import { BASE } from './config'
import { Index } from './Index'

/** m6 · Titânio — mostrador: sem abas; uma cápsula de titânio escovado e um índice em tela cheia. */
export function Shell() {
  useThemeClass('theme-m6', '#ecebe7')
  const chat = useChat()
  const [open, setOpen] = useState(false)
  const wide = useWide()
  const close = useCallback(() => setOpen(false), [])
  const item = ({ isActive }: { isActive: boolean }) => cn('flex h-10 items-center rounded-full px-4 text-[13px] tracking-[0.06em] transition-colors', isActive ? 'bg-brand-600 text-on-brand' : 'text-slate-gray')
  return (
    <MarkContext.Provider value={Mark}>
      <Frame wide backdrop="linear-gradient(180deg,#e4e3df,#d3d2ce)">
        {wide && <TopNav chat={chat} />}
        <main className={cn('flex flex-1 flex-col', !wide && 'pb-28')}>
          <Outlet context={chat} />
        </main>
        {!wide && (<>
        <nav aria-label="Principal" className={cn(fixedCol, 'safe-bottom bottom-0 z-40 flex justify-center pb-4')}>
          <div className="brushed flex items-center gap-1 rounded-full p-1 shadow-[0_0_0_0.5px_rgb(0_0_0/.18),0_12px_30px_-12px_rgb(0_0_0/.4),inset_0_1px_0_rgb(255_255_255/.8)]">
            <NavLink to={BASE + '/inicio'} className={item}>Início</NavLink>
            <NavLink to={BASE + '/assistente'} className={item}>ANA</NavLink>
            <button onClick={() => setOpen(true)} className="flex h-10 items-center rounded-full px-4 text-[13px] tracking-[0.06em] text-slate-gray">Índice</button>
          </div>
        </nav>
        <Index open={open} onClose={close} />
        </>)}
      </Frame>
    </MarkContext.Provider>
  )
}
