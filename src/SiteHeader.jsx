import { useEffect, useRef, useState } from 'react'
import Wordmark from './Wordmark.jsx'
import { EDU_URL } from './company.js'

export default function SiteHeader({lang='ko', onLanguage, page, contact}) {
  const ko = lang === 'ko'
  const [open,setOpen] = useState(false)
  const [raised,setRaised] = useState(false)
  const button = useRef(null)
  const header = useRef(null)
  const home = ko ? '/' : '/?lang=en'
  const links = [
    ['about', ko?'회사 소개':'About'],
    ['programs', ko?'위탁교육 프로그램':'Training'],
    ['stories', ko?'교육 현장과 소식':'Field notes'],
    ['apps', ko?'수업용 앱':'Teaching apps'],
    ['edu', ko?'평생교육원':'Learning center'],
  ]
  useEffect(() => {
    const scroll = () => setRaised(window.scrollY > 8)
    const outside = e => { if (!header.current?.contains(e.target)) setOpen(false) }
    const escape = e => { if(e.key === 'Escape' && open){setOpen(false); button.current?.focus()} }
    scroll()
    window.addEventListener('scroll',scroll,{passive:true})
    document.addEventListener('pointerdown',outside)
    document.addEventListener('keydown',escape)
    return ()=>{window.removeEventListener('scroll',scroll);document.removeEventListener('pointerdown',outside);document.removeEventListener('keydown',escape)}
  }, [open])
  const items = mobile => links.map(([key,label]) => {
    const external = key === 'edu'
    const url = external ? EDU_URL+'/' : '/'+(key === 'about' ? 'company' : key)+'/'+(!ko && key!=='apps'?'?lang=en':'')
    return <li key={key}><a href={url} onClick={()=>setOpen(false)} {...(external?{target:'_blank',rel:'noreferrer'}:{})}
      aria-current={page===key?'page':undefined}
      className={(mobile?'block py-3.5 border-t border-line text-lg ':'')+'transition-colors hover:text-accent_deep '+(page===key?'font-bold text-accent_deep':'')}>{label}{external&&<span className="text-sm ml-1" aria-hidden="true">↗</span>}</a></li>
  })
  return <header ref={header} className={'fixed top-0 inset-x-0 z-50 print:hidden backdrop-blur-md transition-shadow '+(open?'bg-white shadow-md':'bg-white/90')+(raised?' shadow-[0_1px_0_#E3E4E0]':'')}>
    <div className="rf-wrap h-16 md:h-[72px] flex justify-between items-center gap-2">
      <a href={page==='home'?'#top':home} onClick={()=>setOpen(false)} aria-label={ko?'리프레임 첫 화면':'Re:Frame home'}><Wordmark className="text-[21px] sm:text-2xl text-ink"/></a>
      <nav className="hidden lg:block" aria-label={ko?'주 메뉴':'Main menu'}><ul className="flex gap-6 xl:gap-8 text-[15px] font-medium text-sub">{items(false)}</ul></nav>
      <div className="flex gap-1 sm:gap-3 items-center">
        <a href={contact || (page==='home'?'#contact':home+'#contact')} onClick={()=>setOpen(false)} className="btn-fill whitespace-nowrap bg-ink text-white border border-ink text-sm font-semibold px-3 sm:px-4 py-2 rounded-md">{ko?'출강 문의':'Contact'}</a>
        {onLanguage&&<div className="flex text-xs font-semibold" role="group" aria-label="Language">{['ko','en'].map(code=><button key={code} onClick={()=>onLanguage(code)} aria-pressed={lang===code} type="button" className={'cursor-pointer px-1.5 sm:px-2 py-2 '+(code===lang?'text-ink':'text-sub hover:text-accent_deep')}>{code==='ko'?'KR':'EN'}</button>)}</div>}
        <button ref={button} type="button" className="lg:hidden w-9 h-10 -mr-2 flex flex-col items-center justify-center gap-1.5 cursor-pointer" onClick={()=>setOpen(!open)} aria-expanded={open} aria-controls="mobile-menu" aria-label={ko?'메뉴':'Menu'}>
          <span className={'block w-5 h-[1.5px] bg-ink transition-transform '+(open?'translate-y-[3.75px] rotate-45':'')}/>
          <span className={'block w-5 h-[1.5px] bg-ink transition-transform '+(open?'-translate-y-[3.75px] -rotate-45':'')}/>
        </button>
      </div>
    </div>
    <nav id="mobile-menu" hidden={!open} className="lg:hidden" aria-label={ko?'모바일 메뉴':'Mobile menu'}><ul className="rf-wrap pb-4 border-b border-line">{items(true)}</ul></nav>
  </header>
}
