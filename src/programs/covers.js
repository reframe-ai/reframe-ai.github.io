// The title on every image must match the visible course name.
export const covers = {
  'generative-ai': ['생성형 AI','업무 활용'],
  'prompt-engineering':['프롬프트','엔지니어링'],
  'data-visualization':['AI 데이터 분석','· 시각화'],
  'no-code-automation':['노코드','업무 자동화'],
  'vibe-coding':['바이브코딩','(웹/앱 만들기)'],
  'ai-agents':['AI 에이전트','구축 · 활용'],
  'google-workspace':['Google AI','워크스페이스 활용'],
  'claude':['Claude','마스터'],
  'ai-content':['AI 콘텐츠','제작'],
  'short-form-video':['쇼츠영상','제작'],
  'ai-video-production':['AI 영상 제작','(기획 → 편집)'],
  'ai-literacy':['AI 리터러시','· 윤리 · 저작권'],
  'writing-learning':['AI 활용','글쓰기 · 학습'],
  'trainer-development':['AI 강사','양성'],
}
export const coverUrl = slug => '/courses/' + slug + '.png'
