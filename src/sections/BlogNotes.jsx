import {useEffect, useState} from 'react'

const channels = [
  {key:'frameview-',ko:'박선례 강사',en:'Park Sun-rye'},
  {key:'reframe_edu',ko:'리프레임평생교육원',en:'Re:Frame Learning Center'},
]

function useLatestPosts(){
  const [data,setData]=useState(null)
  useEffect(()=>{
    const controller=new AbortController()
    let busy=false
    async function refresh(){
      if(busy || document.hidden) return
      busy=true
      try{
        const res=await fetch('/api/field-notes',{signal:controller.signal})
        if(!res.ok)throw new Error('feed')
        const next=await res.json()
        if(!Array.isArray(next.posts)||!next.sources)throw new Error('format')
        if(!controller.signal.aborted)setData(next)
      }catch{
        if(!controller.signal.aborted)setData({posts:[],sources:{'frameview-':'error',reframe_edu:'error'}})
      }finally{busy=false}
    }
    refresh()
    const interval=window.setInterval(refresh,300000)
    document.addEventListener('visibilitychange',refresh)
    return ()=>{controller.abort();window.clearInterval(interval);document.removeEventListener('visibilitychange',refresh)}
  },[])
  return data
}

function Entry({post,lang}){
  return <li className="rf-entry"><a href={post.url} target="_blank" rel="noreferrer" className="group">
    <span className="rf-source">{channels.find(c=>c.key===post.source)?.[lang]}</span>
    <span className="rf-story-title">{post.title}</span>
    <time dateTime={post.date}>{post.date.replaceAll('-','.')}</time>
    <span className="rf-out" aria-hidden="true">↗</span>
  </a></li>
}
export default function BlogNotes({lang, compact=false}){
  const ko=lang==='ko'
  const copy=(a,b)=>ko?a:b
  const [active,setActive]=useState('all')
  const [limit,setLimit]=useState(8)
  const data=useLatestPosts()
  // A sponsored introduction to a different provider stays on the personal blog.
  const filter=p=>p.url!=='https://blog.naver.com/frameview-/224452372541' && (active==='all'||p.source===active)
  const posts=data?.posts.filter(filter)??[]
  // Reserve a home slot for the latest article from each blog, including a slower channel.
  const featured = new Set(channels.map(c=>posts.find(p=>p.source===c.key)).filter(Boolean))
  for(const post of posts){ if(featured.size>=4)break;featured.add(post) }
  const shown=compact?posts.filter(p=>featured.has(p)):posts.slice(0,limit)
  const failed=channels.filter(c=>data?.sources[c.key]==='error'&&(active==='all'||active===c.key))
  return <div className={compact?'rf-compact':''}>
    {!compact&&<div role="group" aria-label={copy('블로그별로 보기','By source')} className="rf-filters">
      {[{key:'all',ko:'전체',en:'All'},...channels].map(c=><button key={c.key} type="button" onClick={()=>{setLimit(8);setActive(c.key)}} aria-pressed={active===c.key}>{c[lang]}</button>)}
    </div>}
    <div className="rf-posts" aria-busy={!data}>
      {shown.length>0&&<ul>{shown.map(p=><Entry key={p.url} post={p} lang={lang}/>)}</ul>}
      {!data&&<p className="rf-empty" role="status">{copy('최신 글을 불러오고 있습니다.','Loading the latest posts…')}</p>}
      {data&&posts.length===0&&!failed.length&&<p role="status" className="rf-empty">{active==='reframe_edu'?copy('교육원 첫 소식을 준비하고 있습니다.','The learning center is preparing its first post.'):copy('아직 공개된 글이 없습니다.','No public posts yet.')}</p>}
      {failed.map(c=><p key={c.key} className="rf-empty" role="status">{c[lang]}{copy('의 글을 불러오지 못했습니다. ',' posts are temporarily unavailable. ')}<a href={'https://blog.naver.com/'+c.key} target="_blank" rel="noreferrer" className="underline">{copy('네이버에서 보기','Open on Naver')} ↗</a></p>)}
    </div>
    {!compact&&limit<posts.length&&<button type="button" onClick={()=>setLimit(n=>n+8)} className="rf-more">{copy('글 더 보기','More posts')} <span>{shown.length} / {posts.length}</span></button>}
    <div className="rf-channels">
      {channels.map(c=><a key={c.key} href={'https://blog.naver.com/'+c.key} target="_blank" rel="noreferrer">{c[lang]} {copy('블로그','blog')} ↗</a>)}
    </div>
  </div>
}
