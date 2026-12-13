// ── '만든 앱' 페이지에 올리는 앱 목록 ─────────────────────────────
// 앱을 더하거나 빼려면 이 파일만 고치면 됩니다. 위에서부터 순서대로 보입니다.
//
//   name    앱 이름
//   url     앱 주소
//   shots   화면 이미지 (public/apps/ 안의 파일 이름). 여러 장이면 아래에 작은 그림으로 나란히 보임
//   kind    'ai'   = AI(API)가 연결된 앱 — 평소에는 꺼 두므로 화면 이미지로 소개
//           'code' = 수업 코드를 넣어야 들어가는 앱
//           'open' = 누구나 바로 써 볼 수 있는 앱
//   desc    무엇을 하는 앱인지 한두 문장
//   why     왜 만들었는지        — 비워 두면 화면에 나오지 않음
//   usedIn  어느 수업에서 썼는지  — 비워 두면 화면에 나오지 않음
//   note    주소 옆에 붙는 안내 (예: 접속 코드 필요) — 비워 두면 나오지 않음

export const APPS = [
  {
    name: '기록이 쉬워지는 간편장부',
    url: 'https://ganpyeon-jangbu.vercel.app/',
    shots: ['ganpyeon-jangbu.jpg'],
    kind: 'ai',
    desc: '영수증 사진이나 메모를 올리면 AI가 읽어서 간편장부로 정리하고, 매출과 지출을 한눈에 보여 줍니다.',
    why: 'AI가 내 사업의 기록 업무를 어떻게 덜어 주는지 직접 보여 드리려고 만든 시연용 앱입니다.',
    usedIn: '2026 여성기업인 AI 상생발전 교류회 (전북산학융합원, 2026.10)',
    note: 'AI 읽기는 수업 날에만 켭니다. 접속 코드가 필요합니다.',
  },
  {
    name: '신기한 AI 사진관',
    url: 'https://senior-ai-photo-studio.vercel.app/',
    shots: ['senior-ai-photo-studio.jpg', 'senior-ai-photo-studio-2.jpg', 'senior-ai-photo-studio-3.jpg'],
    kind: 'ai',
    desc: '사진 한 장을 올리고 복장과 장소를 고르면 새로운 모습의 사진으로 바꿔 줍니다. 참여자 사진은 서버에 남기지 않습니다.',
    why: '어르신 수업에서 강사가 참여자 사진을 그 자리에서 편집해 드리려고 만든 강사용 도구입니다.',
    usedIn: '시니어 디지털 수업',
    note: '강사 전용입니다. 숫자암호가 필요합니다.',
  },
  {
    name: '남제골 안전지도',
    url: 'https://namje-safety-map.vercel.app/',
    shots: ['namje-safety-map.jpg', 'namje-safety-map-2.jpg', 'namje-safety-map-3.jpg'],
    kind: 'code',
    desc: '현장에서 찍은 사진과 위험요소를 지도 위에 기록하고, 조별 기록을 모아 마을 안전지도를 만듭니다. AI 분석과 비교해 볼 수 있습니다.',
    why: '학생들이 현장을 직접 조사하고 기록을 한 지도에 모으는 수업을 하려고 만들었습니다.',
    usedIn: '순천제일대학교 소방방재과 · AI 안전지도 실습 (2026.03)',
    note: '수업 코드가 필요합니다.',
  },
  {
    name: '순천 역전시장 산업안전지도',
    url: 'https://suncheon-market-safety-map.vercel.app/',
    shots: ['suncheon-market-safety-map.jpg'],
    kind: 'code',
    desc: '남제골 안전지도를 순천 역전시장에 맞게 바꾼 앱입니다. 시장을 일터로 보고 산업재해 위험요소를 조별로 기록합니다.',
    why: '',
    usedIn: '순천제일대학교 산업안전보건과',
    note: '수업 코드가 필요합니다.',
  },
  {
    name: '반려동물 나들이 앱',
    url: 'https://pet-trip-demo.vercel.app/',
    shots: ['pet-trip-demo.jpg'],
    kind: 'open',
    desc: '경기관광공사의 반려동물 동반 관광정보로 만든 나들이 장소 찾기 앱입니다. 지역을 고르거나 업체명으로 찾습니다.',
    why: '공공데이터로 앱을 만드는 과정을 수업에서 보여 주려고 만든 시연용 앱입니다.',
    usedIn: '광주자연과학고 반려동물과 · 바이브코딩 수업 (2026.11)',
    note: '',
  },
  {
    name: 'AI 융합 진로 탐색',
    url: 'https://career-exploration-ai.vercel.app/',
    shots: ['career-exploration-ai.jpg'],
    kind: 'ai',
    desc: 'AI와 함께 미래 직업을 탐색하고, 실제 학습경로까지 정리해 보는 진로 탐색 앱입니다.',
    why: '',
    usedIn: '',
    note: '',
  },
  {
    name: '나의 다중지능 진로적성 진단',
    url: 'https://career-aptitude-app.vercel.app/',
    shots: ['career-aptitude-app.jpg'],
    kind: 'open',
    desc: '가드너의 다중지능 이론을 바탕으로 한 56문항 진단입니다. 강점 지능과 어울리는 직업을 알려 줍니다. 로그인 없이 바로 시작합니다.',
    why: '',
    usedIn: '',
    note: '',
  },
  {
    name: 'AI 활용능력 자가검진',
    url: 'https://ai-competency-self-assessment.vercel.app/',
    shots: ['ai-competency-self-assessment.jpg'],
    kind: 'open',
    desc: '나의 AI 활용능력이 어느 수준인지 스스로 점검합니다. 입문용(15문항)과 실무자용(18문항) 중에서 고릅니다.',
    why: '',
    usedIn: '',
    note: '',
  },
  {
    name: '리프레임 수업설계',
    url: 'https://reframe-class-design.vercel.app/',
    shots: ['reframe-class-design.jpg'],
    kind: 'open',
    desc: '과정을 고르고 회차를 정하면 강의계획서, 상세 계획안, 따라하기 카드, 수업 화면까지 한 번에 만들어 줍니다.',
    why: '',
    usedIn: '',
    note: '',
  },
  {
    name: '오늘의 으쌰으쌰',
    url: 'https://eussya.vercel.app/',
    shots: ['eussya.jpg'],
    kind: 'ai',
    desc: '오늘 하루의 움직임을 체크하면 따뜻한 위로와 응원을 돌려줍니다. 거창한 운동이 아니어도 괜찮습니다.',
    why: '',
    usedIn: '',
    note: '',
  },
];
