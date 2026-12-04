import { Plus } from 'lucide-react'
import { cn } from '@/lib/cn'
import { Composer } from '../Composer'
import { fixedCol } from '../Frame'
import { QUICK_ASKS, useChatCtx } from '../kit'
import { Thread } from '../Thread'
import { useAskFromState } from '../useAsk'
import { caps, Dial } from './brand'

const STATE = { idle: 'em repouso', thinking: 'calculando', responding: 'respondendo' }

/** ANA m6: cabeçalho de uma linha, mostrador pequeno que acelera ao pensar. */
export function Assistente() {
  const chat = useChatCtx()
  useAskFromState(chat.startWith)
  return (
    <div className="flex flex-1 flex-col">
      <header className="safe-top sticky top-0 z-30 flex items-center gap-2 border-b-[0.5px] border-line bg-canvas/90 px-4 py-1.5 backdrop-blur-xl">
        <Dial size={52} state={chat.anaState} className="-my-1" />
        <div className="flex-1">
          <p className="text-[16px] font-w400 tracking-[-0.01em]">ANA</p>
          <p className="font-['Cormorant_Garamond'] text-[14px] text-slate-gray italic">{STATE[chat.anaState]}</p>
        </div>
        <button onClick={chat.newConversation} aria-label="Nova conversa" className="grid size-9 place-items-center rounded-full border-[0.5px] border-line"><Plus size={16} strokeWidth={1.3} /></button>
      </header>
      <Thread
        chat={chat}
        className="flex-1 px-5 pt-5 pb-28"
        empty={
          <div className="pt-8">
            <p className={caps}>Sugestões</p>
            <ul className="mt-3 border-t-[0.5px] border-line">
              {QUICK_ASKS.map((q) => (
                <li key={q} className="border-b-[0.5px] border-line">
                  <button onClick={() => chat.send(q)} className="w-full py-3.5 text-left text-[16px] font-w300">{q}</button>
                </li>
              ))}
            </ul>
          </div>
        }
      />
      <div className={cn(fixedCol, 'bottom-[calc(64px+env(safe-area-inset-bottom))] z-30 px-4 pb-2')}>
        <Composer onSend={(t) => chat.send(t)} disabled={chat.anaState === 'thinking'} className="rounded-[22px] border-[0.5px] shadow-popover" />
      </div>
    </div>
  )
}
