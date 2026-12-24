// 첫 화면과 상세 페이지가 함께 쓰는 과정명. 주소는 발행한 뒤에도 유지합니다.
export const programs = [
  { slug: 'public-sector-ai', ko: '공공기관 생성형 AI 업무 활용', en: 'Generative AI for public agencies' },
  { slug: 'university-teaching', ko: '대학 교원 AI 교수법 연수', en: 'AI for university teaching' },
  { slug: 'small-business-ai', ko: '소상공인·여성기업인 AI 실무', en: 'AI for small business owners' },
  { slug: 'career-educators', ko: '진로교육 강사 바이브코딩 연수', en: 'Vibe coding for career educators' },
  { slug: 'digital-literacy', ko: '중장년·시니어 디지털 역량 교육', en: 'Digital skills for older adults' },
]

export const programPath = (slug, lang = 'ko') =>
  `/programs/${slug}/${lang === 'en' ? '?lang=en' : ''}`
