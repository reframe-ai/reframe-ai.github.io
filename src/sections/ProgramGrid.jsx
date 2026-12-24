import { useState } from 'react'
import { programPath } from '../programs/catalog.js'
import { topics, tracks, topicText } from '../programs/topics.js'
import { coverUrl } from '../programs/covers.js'

const featured = ['generative-ai','vibe-coding','ai-content']
export default function ProgramGrid({lang,compact=false}){
  const ko=lang==='ko'
  const [group,setGroup]=useState('all')
  const [list,setList]=useState(false)
  const shown=compact?featured.map(slug=>topics.find(p=>p.slug===slug)):topics.filter(p=>group==='all'||p.group===group)
  return <>
    {!compact&&<div className="rf-tools">
      <div className="rf-filters" role="group" aria-label={ko?'교육 분야':'Topic'}>
        {[{key:'all',ko:'전체',en:'All'},...tracks].map(({key,...labels})=><button key={key} type="button" onClick={()=>setGroup(key)} aria-pressed={group===key}>{labels[lang]} <span>{key==='all'?topics.length:topics.filter(p=>p.group===key).length}</span></button>)}
      </div>
      <button type="button" className="rf-view" aria-pressed={list} onClick={()=>setList(!list)}>
        <svg viewBox="0 0 20 20" width="18" height="18" stroke="currentColor" fill="none" strokeWidth="1.8" aria-hidden="true">{list?<path d="M2 2h6v6H2zM12 2h6v6h-6zM2 12h6v6H2zM12 12h6v6h-6z"/>:<path d="M1 4h3m2 0h13M1 10h3m2 0h13M1 16h3m2 0h13"/>}</svg>
        {list?(ko?'썸네일 보기':'Thumbnails'):(ko?'목록으로 비교':'Compare as list')}
      </button>
    </div>}
    <p className="sr-only" role="status">{ko?shown.length+'개 과정':shown.length+' programs'}</p>
    <ul className={list?'rf-list':'rf-grid'}>
      {shown.map((p,i)=><li key={p.slug}>
        <a href={programPath(p.slug,lang)} className="rf-course">
          {!list&&<div className="rf-cover"><img src={coverUrl(p.slug)} alt={p[lang]+(ko?' 과정 썸네일':' course cover')} width="1200" height="630" loading={i<3&&!compact?'eager':'lazy'} decoding="async"/></div>}
          {list&&<div className="rf-meta"><span>{p.number}</span>{tracks.find(t=>t.key===p.group)[lang]}</div>}
          <h3>{p[lang]} <span aria-hidden="true">→</span></h3>
          {list&&<div className="rf-audience">{topicText(p,lang).audience}</div>}
          <p>{topicText(p,lang).short}</p>
        </a>
      </li>)}
    </ul>
  </>
}
