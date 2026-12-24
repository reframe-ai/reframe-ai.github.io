import {reading, readingUrl} from './reading.js'
import {useState, useEffect} from 'react'
import SiteHeader from '../SiteHeader.jsx'
import Wordmark from '../Wordmark.jsx'
import { programs, programPath } from './catalog.js'
import { topics, tracks, topicText, related } from './topics.js'
import {usePageLanguage} from './usePageLanguage.js'

const apps={
  'vibe-coding':['ganpyeon-jangbu','간편장부 앱 화면','Receipt ledger app'],
  'ai-literacy':['ai-competency-self-assessment','AI 활용능력 자가검진','AI skills self-assessment'],
  'trainer-development':['reframe-class-design','리프레임 수업설계','Lesson design tool'],
  'data-visualization':['namje-safety-map','남제골 안전지도','Namjegol safety map'],
}
export default function TopicPage({slug}){
  const [choice, choose]=useState(null)
  const initial=usePageLanguage()
  const lang=choice??initial
  useEffect(()=>{document.documentElement.lang=lang},[lang])
  const ko=lang==='ko'
  const t=(a,b)=>ko?a:b
  const query=ko?'':'?lang=en'
  const topic=topics.find(x=>x.slug===slug)
  const group=tracks.find(g=>g.key===topic.group)
  const info=topicText(topic,lang)
  const plans=related[slug].map(s=>programs.find(p=>p.slug===s))
  const others=topics.filter(p=>p.group===topic.group&&p.slug!==slug).slice(0,3)
  const app=apps[slug]
  const contact='/?program='+slug+(ko?'':'&lang=en')+'#contact'
  return <>
    <SiteHeader page="programs" lang={lang} onLanguage={choose} contact={contact}/>
    <main className="rf-topic">
      <section className="rf-wrap rf-intro">
        <a className="rf-back" href={'/programs/'+query}>← {t('위탁교육 프로그램','Training programs')}</a>
        <div className="rf-topic-hero">
          <div>
            <p className="rf-kicker">{topic.number} <span className="mx-2">/</span> {group[lang]}</p>
            <h1>{topic[lang]}</h1>
            <p className="rf-lede">{info.intro}</p>
            <div className="flex gap-x-7 gap-y-3 flex-wrap items-center mt-8 print:hidden">
              <a href={contact} className="rf-action btn-fill">{t('이 과정 문의하기','Request training')} <span className="arrow">→</span></a>
              <a href="#examples" className="font-bold hover:text-accent_deep">{t('수업 예시 보기','See class examples')} ↓</a>
            </div>
          </div>
          <dl className="rf-facts">
            {[[t('교육 대상','Who it’s for'),info.audience],[t('실습 준비','Equipment'),info.needs],[t('운영 방식','Format'),t('2~3시간 특강부터 여러 회차의 실습 과정까지 대상과 일정에 맞춰 구성합니다.','Choose a two- to three-hour introduction or a series of workshops tailored to your group.')]].map(([key,v])=><div key={key}><dt>{key}</dt><dd>{v}</dd></div>)}
          </dl>
        </div>
      </section>
      <section className="bg-surface" id="examples"><div className="rf-wrap rf-space">
        <p className="rf-kicker">{t('수업 예시','Sample workshops')}</p>
        <h2>{t('이런 수업을 할 수 있습니다','How different groups can use these skills')}</h2>
        <p className="text-sub mt-4">{t('기관에 필요한 수업을 고르거나 여러 예시를 조합해 의뢰하실 수 있습니다.','Choose one example or combine activities for your group.')}</p>
        <div className="rf-examples">
          {info.examples.map(([title,body],i)=><article key={title}><span aria-hidden="true">{'ABC'[i]}</span><h3>{title}</h3><p>{body}</p></article>)}
        </div>
      </div></section>
      <section className="rf-wrap rf-space rf-pair">
        <h2>{t('무엇을 배우나요?','What you will learn')}</h2>
        <ol className="rf-steps">{info.steps.map((s,i)=><li key={i}><span>0{i+1}</span><p>{s}</p></li>)}</ol>
      </section>
      {(plans.length>0||app||reading[slug])&&<section className="rf-wrap rf-pair rf-section-line">
        <h2>{t('관련 수업과 자료','Lesson plans and resources')}</h2>
        <div className="rf-links">
          {plans.map(p=><a key={p.slug} href={programPath(p.slug,lang)}>{p[lang]} <span>→</span></a>)}
          {app&&<a href={'/apps/#'+app[0]}>{app[ko?1:2]} <span>→</span></a>}
          {reading[slug]&&<a href={readingUrl(slug)} target="_blank" rel="noreferrer"><div><small className="block text-sm text-sub font-medium mb-1">{t('박선례 강사 블로그','Instructor blog · Korean')}</small>{reading[slug][ko?1:2]}</div> <span>↗</span></a>}
        </div>
      </section>}
      <section className="rf-wrap rf-close"><div className="rf-ask">
        <div><h2>{t('기관에 맞춰 교육을 설계합니다','Plan a workshop for your organization')}</h2>
        <p>{t('대상과 인원, 교육 시간, 수업 후 직접 해내고 싶은 일을 알려 주세요.','Tell us about your audience, time available and the skills you want to take away.')}</p></div>
        <a href={contact} className="btn-fill rf-action">{t('이 과정 문의하기','Request training')} <span className="arrow">→</span></a>
      </div></section>
      <nav aria-label={t('같은 분야 교육과정','More in this track')} className="rf-wrap rf-related print:hidden">
        <h2>{t('같은 분야의 다른 과정','More in this track')}</h2>
        <div>{others.map(p=><a key={p.slug} href={programPath(p.slug,lang)}>{p[lang]} →</a>)}</div>
      </nav>
    </main>
    <footer className="border-t border-line bg-surface"><div className="rf-wrap py-9 flex flex-wrap gap-4 items-center justify-between"><a href={'/'+query}><Wordmark className="text-xl" /></a>
      <a href={'/programs/'+query} className="font-semibold hover:text-accent_deep">{t('전체 위탁교육 프로그램','All programs')} →</a>
    </div></footer>
  </>
}
