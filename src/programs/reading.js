// Hand-picked public articles from the instructor. Latest posts use the RSS feeds separately.
export const reading = {
  'generative-ai': ['224268376454', '공공기관 AI교육 후기 — 강사가 현장에서 배운 것', 'Lessons from a public-sector workshop'],
  'prompt-engineering': ['224283139872', 'AI를 처음 사용할 때 질문하는 법', 'Asking your first question'],
  'data-visualization': ['224273774635', 'Claude로 엑셀과 PDF 자료 정리하기', 'Organizing spreadsheets and PDFs'],
  'vibe-coding': ['224522650572', '휴대폰으로 참여하는 송년회 미디어월 만들기', 'Building an interactive guestbook'],
  'ai-agents': ['224271134480', '흩어진 링크와 자료를 정리하는 에이전트 만들기', 'An agent for organizing links and documents'],
  'google-workspace': ['224401842630', '구글 설문지로 설문과 형성평가 만들기', 'Surveys and quizzes with Google Forms'],
  claude: ['224277878674', '강사 동료들과 Claude 데스크톱 써보기', 'Exploring Claude Desktop with fellow instructors'],
  'ai-content': ['224272945866', '블로그 썸네일부터 제품 목업까지', 'From blog thumbnails to product mockups'],
  'ai-video-production': ['224522944564', 'AI 애니메이션을 위한 30초 영상 재료 준비하기', 'Preparing material for a 30-second animation'],
  'ai-literacy': ['224272877442', '문화예술인 100명에게 AI 저작권을 이야기하다', 'Discussing AI and copyright with 100 artists'],
  'writing-learning': ['224268510717', '읽기 전에 듣는다 — 노트북LM 오디오 오버뷰 활용법', 'Studying with NotebookLM Audio Overviews'],
  'trainer-development': ['224406611479', '퀴즈를 푼 직후 정답과 해설을 보여 주는 방법', 'Giving immediate feedback on quizzes'],
}
export const readingUrl = slug => 'https://blog.naver.com/frameview-/' + reading[slug][0]
