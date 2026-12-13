import React, { useEffect, useState } from 'react';
import { COMPANY, NEWS_URL } from '../company.js';
import Wordmark from '../Wordmark.jsx';
import { APPS } from './data.js';

const KIND = {
  ai: { label: 'AI 연결 · 화면으로 소개', cls: 'bg-accent_tint text-accent_deep' },
  code: { label: '수업 코드로 입장', cls: 'bg-surface text-sub border border-line' },
  open: { label: '바로 써 볼 수 있음', cls: 'bg-surface text-sub border border-line' },
};

// ── 앱 한 칸 — 화면 이미지 · 소개 · 왜 만들었나 · 활용한 수업 · 주소 ─────────
function AppCard({ app }) {
  const [cur, setCur] = useState(0);
  const kind = KIND[app.kind] ?? KIND.open;
  const host = app.url.replace(/^https?:\/\//, '').replace(/\/$/, '');

  return (
    <article className="flex flex-col">
      <a href={app.url} target="_blank" rel="noreferrer" aria-label={`${app.name} 열기`}
        className="group block aspect-[16/10] overflow-hidden rounded-lg border border-line bg-surface">
        <img
          src={`/apps/${app.shots[cur]}`}
          alt={`${app.name} 화면`}
          width="1280" height="800" loading="lazy" decoding="async"
          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
        />
      </a>

      {app.shots.length > 1 && (
        <div className="mt-3 flex gap-2" role="group" aria-label={`${app.name} 화면 고르기`}>
          {app.shots.map((s, i) => (
            <button key={s} type="button" onClick={() => setCur(i)} aria-pressed={cur === i}
              aria-label={`${i + 1}번째 화면`}
              className={`w-20 aspect-[16/10] overflow-hidden rounded border transition-colors ${cur === i ? 'border-ink' : 'border-line hover:border-sub'}`}>
              <img src={`/apps/${s}`} alt="" loading="lazy" className="w-full h-full object-cover object-top" />
            </button>
          ))}
        </div>
      )}

      <p className="mt-6">
        <span className={`inline-block text-sm font-semibold rounded-full px-3 py-1 ${kind.cls}`}>{kind.label}</span>
      </p>
      <h2 className="mt-3 text-2xl md:text-[28px] font-bold leading-[1.25] text-ink">{app.name}</h2>
      <p className="mt-3 text-base md:text-lg text-sub leading-relaxed">{app.desc}</p>

      {(app.why || app.usedIn) && (
        <dl className="mt-6 border-t border-line">
          {app.why && (
            <div className="py-4 border-b border-line grid sm:grid-cols-[104px_1fr] gap-x-4 gap-y-1">
              <dt className="text-base font-semibold text-ink">왜 만들었나</dt>
              <dd className="text-base text-sub leading-relaxed">{app.why}</dd>
            </div>
          )}
          {app.usedIn && (
            <div className="py-4 border-b border-line grid sm:grid-cols-[104px_1fr] gap-x-4 gap-y-1">
              <dt className="text-base font-semibold text-ink">활용한 수업</dt>
              <dd className="text-base text-sub leading-relaxed">{app.usedIn}</dd>
            </div>
          )}
        </dl>
      )}

      <p className="mt-5 flex flex-wrap items-baseline gap-x-4 gap-y-1">
        <a href={app.url} target="_blank" rel="noreferrer"
          className="text-base font-semibold text-accent_deep underline-offset-4 hover:underline break-all">
          {host} <span className="arrow">↗</span>
        </a>
        {app.note && <span className="text-sm text-sub">{app.note}</span>}
      </p>
    </article>
  );
}

export default function AppsPage() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const container = 'max-w-[1240px] mx-auto px-5 md:px-10';

  return (
    <div className="bg-white text-ink">

      {/* ── NAV ─────────────────────────────────────────────── */}
      <header className={`fixed top-0 inset-x-0 z-50 backdrop-blur-md bg-white/90 transition-shadow ${scrolled ? 'shadow-[0_1px_0_#E3E4E0]' : ''}`}>
        <div className={`${container} h-16 md:h-[72px] flex items-center justify-between gap-6`}>
          <a href="/" aria-label="Re:Frame 첫 화면">
            <Wordmark className="text-2xl text-ink" />
          </a>
          <div className="flex items-center gap-4 sm:gap-6">
            <a href="/" className="text-[15px] font-medium text-sub hover:text-ink transition-colors">첫 화면</a>
            <a href="/#contact" className="btn-fill whitespace-nowrap bg-ink text-white border border-ink text-sm font-semibold px-3 sm:px-4 py-2 rounded-md">
              출강 문의
            </a>
          </div>
        </div>
      </header>

      <main>
        {/* ── 머리말 ───────────────────────────────────────── */}
        <section className="pt-28 md:pt-36 pb-12 md:pb-16">
          <div className={container}>
            <p className="fade-in text-base md:text-lg font-bold text-accent_deep mb-4 md:mb-5">만든 앱</p>
            <h1 className="fade-in text-[36px] leading-[1.18] sm:text-5xl md:text-6xl font-bold text-ink" style={{ '--d': '80ms' }}>
              수업에 필요해서<br />직접 만든 앱
            </h1>
            <p className="fade-in mt-6 md:mt-8 text-lg md:text-xl text-sub leading-relaxed max-w-2xl" style={{ '--d': '200ms' }}>
              수업 현장에서 쓰려고 만든 웹앱을 모았습니다. 왜 만들었는지, 어느 수업에서 썼는지 함께 적었습니다.
            </p>
            <p className="fade-in mt-4 text-base text-sub leading-relaxed max-w-2xl" style={{ '--d': '280ms' }}>
              AI가 연결된 앱은 수업 때만 켜 두기 때문에, 평소에는 화면 이미지로 소개합니다.
            </p>
          </div>
        </section>

        {/* ── 앱 목록 ─────────────────────────────────────── */}
        <section className="pb-20 md:pb-28">
          <div className={`${container} grid md:grid-cols-2 gap-x-10 lg:gap-x-14 gap-y-16 md:gap-y-20 border-t border-line pt-12 md:pt-16`}>
            {APPS.map(app => <AppCard key={app.url} app={app} />)}
          </div>
        </section>

        {/* ── 문의 ───────────────────────────────────────── */}
        <section className="bg-surface py-16 md:py-20">
          <div className={`${container} flex flex-wrap items-center justify-between gap-6`}>
            <p className="font-heading text-2xl md:text-3xl font-bold leading-[1.3] text-ink">
              수업에 맞는 앱이 필요하시면 알려 주세요.
            </p>
            <a href="/#contact" className="btn-fill bg-ink text-white border border-ink px-6 py-3.5 rounded-md font-semibold">
              출강 문의하기 <span className="arrow">→</span>
            </a>
          </div>
        </section>
      </main>

      {/* ── FOOTER ───────────────────────────────────────────── */}
      <footer className="bg-surface border-t border-line">
        <div className={`${container} py-12 grid md:grid-cols-12 gap-8 text-sm`}>
          <div className="md:col-span-7">
            <Wordmark className="text-xl text-ink" />
            <p className="text-sub mt-4 leading-relaxed">
              주식회사 리프레임 · 대표 박선례
              {COMPANY.bizNo && <> · 사업자등록번호 {COMPANY.bizNo}</>}
              <br />
              {COMPANY.address} · {COMPANY.email}
              {COMPANY.phone && <> · <a href={`tel:${COMPANY.phone.replaceAll('-', '')}`} className="hover:text-ink">{COMPANY.phone}</a></>}
            </p>
            <p className="mt-4">
              <a href="/privacy.html" className="font-semibold text-ink underline underline-offset-2">개인정보처리방침</a>
            </p>
          </div>
          <div className="md:col-span-5 md:text-right">
            <p className="text-sub mb-2">함께 운영하는 곳</p>
            <a href={NEWS_URL} target="_blank" rel="noreferrer" className="font-semibold text-ink hover:text-accent_deep">
              Re<span className="text-accent">:</span>frame News <span className="arrow">↗</span>
            </a>
            <p className="text-sub mt-8">© 2026 주식회사 리프레임 Re:Frame</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
