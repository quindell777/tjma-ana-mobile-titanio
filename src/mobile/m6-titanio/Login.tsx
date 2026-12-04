import { MarkContext, useThemeClass } from '../brand'
import { Frame } from '../Frame'
import { LoginFields } from '../kit'
import { caps, Dial, Mark } from './brand'
import { BASE } from './config'
import { useWide } from '../useMedia'
import { LoginDesk } from './Desk'

/** Entrada m6: mostrador de titânio sobre metal escovado, campos de linha única. */
export function Login() {
  useThemeClass('theme-m6', '#e4e3df')
  const wide = useWide()
  if (wide) return <MarkContext.Provider value={Mark}><Frame wide><LoginDesk /></Frame></MarkContext.Provider>
  return (
    <MarkContext.Provider value={Mark}>
      <Frame backdrop="linear-gradient(180deg,#e4e3df,#d3d2ce)">
        <div className="flex min-h-dvh flex-col">
          <div className="brushed safe-top relative flex flex-col items-center rounded-b-[36px] pb-6 shadow-[inset_0_-1px_0_rgb(0_0_0/.08)]">
            <div className="flex w-full items-center justify-between px-6 pt-4">
              <span className={caps}>TJMA</span>
              <span className={caps}>Ti · 22</span>
            </div>
            <Dial size={300} />
            <h1 className="-mt-2 text-[56px] leading-none font-w200 tracking-[-0.06em]">ana</h1>
            <p className="font-['Cormorant_Garamond'] text-[19px] text-slate-gray italic">assistente do Tribunal de Justiça do Maranhão</p>
          </div>
          <div className="safe-bottom mt-auto px-7 pt-8 pb-8">
            <LoginFields
              to={BASE + '/inicio'}
              labelCls={caps}
              inputCls="h-11 w-full border-0 border-b-[0.5px] border-ink-black/40 bg-transparent px-0 text-[17px] font-w300 outline-none focus:border-ink-black"
              buttonCls="rounded-full bg-brand-600 text-[15px] font-w400 tracking-[0.04em] text-on-brand"
            />
          </div>
        </div>
      </Frame>
    </MarkContext.Provider>
  )
}
