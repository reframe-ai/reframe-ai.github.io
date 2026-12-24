import { useEffect, useState } from 'react'
import Wordmark from '../Wordmark.jsx'
import { COMPANY } from '../company.js'
import { programs } from './catalog.js'
import { usePageLanguage } from './usePageLanguage.js'
import { lessons } from './lessons.js'

const container = 'max-w-[1240px] mx-auto px-5 md:px-10'
const action = 'btn-fill inline-flex items-center gap-4 bg-ink text-white rounded-md font-semibold px-5 py-3.5'
const eyebrow = 'text-accent_deep font-bold mb-3'
const title = 'text-2xl md:text-3xl font-bold leading-snug'

export default function ProgramPage({ slug }) {
  const [choice, setChoice] = useState(null)
  const initial = usePageLanguage()
  const lang = choice ?? initial
  const ko = lang === 'ko'
  const active = programs.find(p => p.slug === slug)
  const lesson = lessons[slug][lang]
  const [sampleTitle, ...sample] = lesson.example
  const home = ko ? '/' : '/?lang=en'
  const contact = `/?program=${slug}${ko ? '' : '&lang=en'}#contact`
  const cta = ko ? '이 과정 문의하기' : 'Request training'
  const t = (kr, en) => ko ? kr : en

  useEffect(() => { document.documentElement.lang = lang }, [lang])

  return (
    <>
      <header className="border-b border-line print:hidden">
        <div className={`${container} h-16 md:h-[72px] flex items-center justify-between gap-2`}>
          <a href={home} aria-label="Re:Frame"><Wordmark className="text-xl sm:text-2xl" /></a>
          <div className="flex items-center gap-1 sm:gap-4">
            <a href={contact} className="btn-fill bg-ink text-white font-semibold text-sm px-3 py-2 rounded-md">
              {t('출강 문의', 'Inquiry')}
            </a>
            <div role="group" aria-label="Language" className="text-xs font-semibold">
              {['ko','en'].map(code => (
                <button key={code} type="button" aria-pressed={lang === code} onClick={() => setChoice(code)}
                  className={`px-2 py-3 cursor-pointer ${lang === code ? 'text-ink' : 'text-sub hover:text-accent_deep'}`}>
                  {code === 'ko' ? 'KR' : 'EN'}
                </button>
              ))}
            </div>
          </div>
        </div>
      </header>
      <main>
        <div className={`${container} pt-6 md:pt-8`}>
          <a className="text-sm font-medium text-sub hover:text-accent_deep print:hidden" href={`${home}#programs`}>
            ← {t('교육 분야 전체 보기', 'All training areas')}
          </a>
          <div className="grid lg:grid-cols-12 items-center gap-10 md:gap-14 pt-10 pb-14 md:py-20 print:py-5">
            <div className="lg:col-span-7">
              <p className={eyebrow}>{t('주식회사 리프레임 · 기관 위탁교육', 'Re:Frame Inc. · Institutional training')}</p>
              <h1 className="text-[2.1rem] sm:text-[2.9rem] lg:text-[3.45rem] font-bold leading-[1.24] tracking-tight">{active[lang]}</h1>
              <p className="mt-6 text-lg text-sub leading-relaxed max-w-[34em]">{lesson.intro}</p>
              <div className="flex flex-wrap gap-x-6 gap-y-3 mt-8 items-center print:hidden">
                <a className={action} href={contact}>{cta} <span className="arrow">→</span></a>
                <a className="font-semibold py-2 hover:text-accent_deep" href="#lesson">{t('실습 순서 보기', 'View outline')} ↓</a>
              </div>
            </div>
            <figure className="lg:col-span-5 bg-surface p-5 md:p-8 rounded-lg">
              <figcaption className="flex items-center justify-between mb-4 font-semibold text-sm text-sub">
                <span>{t('수업 자료 예시', 'Sample worksheet')}</span>
                <span aria-hidden="true" className="font-heading text-accent_deep tracking-wide">Re:Frame</span>
              </figcaption>
              <div className="relative bg-white border border-line shadow-[4px_5px_0_#E3E4E0] p-5 sm:p-7">
                <div aria-hidden="true" className="absolute right-5 -top-px w-5 h-7 bg-accent [clip-path:polygon(0_0,100%_0,100%_100%,50%_76%,0_100%)]" />
                <p className="font-heading text-xl font-bold mb-4 mr-5">{sampleTitle}</p>
                <dl>
                  {sample.map(([name, text]) =>
                    <div key={name} className="grid grid-cols-[26%_1fr] gap-3 py-3 last:pb-0 text-[15px] border-t border-line">
                      <dt className="font-semibold text-accent_deep">{name}</dt><dd>{text}</dd>
                    </div>)}
                </dl>
              </div>
            </figure>
          </div>
          <dl className="grid md:grid-cols-3 gap-6 md:gap-10 py-8 md:py-10 border-y border-line">
            {[[t('교육 대상','Audience'),lesson.audience], [t('준비물','What to bring'),lesson.equipment], [t('실습 결과물','What you make'),lesson.output]].map(([label, value]) =>
              <div key={label}><dt className="font-bold mb-1.5">{label}</dt><dd className="text-sub leading-relaxed">{value}</dd></div>)}
          </dl>
          <section id="lesson" className="grid md:grid-cols-12 gap-8 md:gap-12 py-14 md:py-20 print:py-5">
            <div className="md:col-span-4">
              <p className={eyebrow}>{t('교육과정 예시', 'Sample outline')}</p>
              <h2 className={title}>{t('이렇게 실습합니다', 'In the classroom')}</h2>
              <p className="mt-4 text-sub leading-relaxed">{t('2~3시간 특강을 기준으로 구성했습니다. 참여자의 경험과 실습 환경에 따라 여러 회차로 나눌 수 있습니다.', 'Designed for a two- to three-hour workshop. The pace and number of sessions can be adjusted to your group and equipment.')}</p>
            </div>
            <ol className="md:col-span-8">
              {lesson.steps.map(([name, body], i) => (
                <li key={name} className="grid grid-cols-[2rem_1fr] gap-3 md:gap-6 py-6 first:pt-0 last:pb-0 border-b border-line last:border-0">
                  <span className="text-accent_deep font-heading font-bold text-lg" aria-hidden="true">0{i+1}</span>
                  <div><h3 className="font-bold text-xl">{name}</h3><p className="text-sub mt-2 leading-relaxed">{body}</p></div>
                </li>
              ))}
            </ol>
          </section>
        </div>
        <section className="bg-surface">
          <div className={`${container} grid md:grid-cols-12 gap-5 md:gap-12 py-12 md:py-16 print:py-4`}>
            <div className="md:col-span-4">
              <p className={eyebrow}>{t('강의 현장','Field notes')}</p>
              <h2 className={title}>{t('박선례 강사의 출강 경험','Park Sun-rye’s teaching experience')}</h2>
            </div>
            <div className="md:col-span-8">
              <p className="text-lg leading-relaxed">{lesson.field}</p>
              <a className="inline-block mt-4 font-semibold text-accent_deep hover:underline underline-offset-4" href={lessons[slug].source}>{lesson.read} ↗</a>
              <p className="text-sm text-sub mt-4">{t('위 내용은 박선례 대표 개인의 강의 경력입니다.', 'This account describes the instructor’s personal teaching experience.')}</p>
            </div>
          </div>
        </section>
        <section className={`${container} grid md:grid-cols-12 gap-6 md:gap-12 py-14 md:py-20 print:py-6`}>
          <div className="md:col-span-4">
            <p className={eyebrow}>{t('전주 · 전북 및 타 지역 출강','Based in Jeonju, South Korea')}</p>
            <h2 className={title}>{t('강사 초청과 과정 위탁', 'Invite a speaker or plan a course')}</h2>
          </div>
          <div className="md:col-span-8">
            <p className="leading-relaxed text-lg">{lesson.ask}</p>
            <p className="text-sub mt-3 leading-relaxed">{t('특강 한 회부터 여러 차시의 기획과 운영까지 주식회사 리프레임과 법인 계약이 가능합니다. 문의하실 때 대상과 인원, 희망 일정을 함께 알려 주세요.', 'Re:Frame Inc. can contract for an individual lecture or design and deliver a series. Please include your audience, group size and preferred dates.')}</p>
            <div className="flex items-center gap-x-6 gap-y-4 flex-wrap mt-7">
              <a href={contact} className={`${action} print:hidden`}>{cta} <span className="arrow">→</span></a>
              <a className="font-semibold hover:underline" href={`mailto:${COMPANY.email}`}>{COMPANY.email}</a>
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t border-line bg-surface text-sm">
        <div className={`${container} py-9 flex flex-wrap gap-5 justify-between items-center`}>
          <a href={home} className="font-bold">{t('주식회사 리프레임','Re:Frame Inc.')}</a>
          <p className="text-sub">{ko ? COMPANY.address : COMPANY.address_en}</p>
          <a className="hover:text-accent_deep print:hidden" href={`${home}#programs`}>{t('다른 교육과정 보기','More programs')} →</a>
        </div>
      </footer>
    </>
  )
}
