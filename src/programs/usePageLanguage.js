import { useSyncExternalStore } from 'react'

// 정적 한국어 HTML과 첫 렌더링을 일치시킨 뒤, 영문으로 이동한 경우만 전환합니다.
const subscribe = () => () => {}
const queryLanguage = () => new URLSearchParams(window.location.search).get('lang') === 'en' ? 'en' : 'ko'
export const usePageLanguage = () => useSyncExternalStore(subscribe, queryLanguage, () => 'ko')
