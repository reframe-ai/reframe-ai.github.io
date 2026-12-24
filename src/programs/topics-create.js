export const createTopics = [
  {
    slug: 'ai-content', number: '09', group: 'CREATE',
    ko: 'AI 콘텐츠 제작', en: 'AI Content Creation',
    kr: {
      intro: '행사 계획서 한 장에서 참가자가 가장 궁금해할 내용을 고릅니다. AI와 함께 문구와 그림을 만들고, 게시판과 휴대폰에서 각각 읽기 좋게 편집합니다.',
      short: '행사 안내문을 포스터와 카드뉴스로 바꿉니다.',
      audience: '기관 홍보 담당자, 도서관·문화센터 실무자, 소상공인',
      needs: '노트북, 행사 안내문 예시, 사용 허가를 받은 사진이나 로고',
      steps: [
        '누가 어디에서 읽을지 정하고 날짜, 장소, 신청 방법을 원문에서 추립니다.',
        'AI가 제안한 제목을 다듬고 문구를 넣을 여백까지 지정해 이미지를 만듭니다.',
        '인쇄본과 모바일 화면에서 글자 크기와 정보의 순서를 확인하고 신청 링크를 열어 봅니다.',
      ],
      examples: [
        ['도서관 독서모임 모집', '긴 모집 공고를 읽고 책 제목과 첫 모임 날짜가 한눈에 들어오는 게시판 포스터를 만듭니다.'],
        ['복지관 이용 안내', '처음 방문한 분이 접수부터 프로그램 신청까지 따라갈 수 있도록 카드뉴스 네 장을 구성합니다.'],
        ['동네 가게의 계절 메뉴', '직접 찍은 메뉴 사진에 가격과 판매 기간을 넣어 매장용 안내판과 SNS 게시물을 만듭니다.'],
      ],
    },
    eng: {
      intro: 'Pick out what visitors need to know from an event brief. Draft copy and images with AI, then adapt the layout for print and mobile.',
      short: 'Turn event notices into posters and social media slides.',
      audience: 'Communications teams, library and cultural center staff, small business owners',
      needs: 'A laptop, a sample notice and photos or logos cleared for use',
      steps: [
        'Identify your readers and where they will see the notice. Check the date, location and registration details against the brief.',
        'Refine an AI-generated headline and create an image with space for the text.',
        'Check type size and reading order in print and on a phone, then test the registration link.',
      ],
      examples: [
        ['Library book club', 'Design a poster that puts the book title and first meeting date in plain sight.'],
        ['Community center guide', 'Create four slides that walk first-time visitors from reception to enrollment.'],
        ['Seasonal menu', 'Add prices and dates to your own photos for an in-store sign and a social post.'],
      ],
    },
  },
  {
    slug: 'short-form-video', number: '10', group: 'CREATE',
    ko: '쇼츠영상 제작', en: 'Short-form Video',
    kr: {
      intro: '휴대폰으로 짧은 세로 영상을 기획하고 촬영합니다. AI로 대본과 자막을 다듬고 소리를 끈 채로 봐도 내용이 전해지는지 확인합니다.',
      short: '스마트폰으로 30초 세로 영상을 찍고 편집합니다.',
      audience: '소상공인, 지역 홍보단, 기관 SNS 담당자',
      needs: '촬영과 편집이 가능한 스마트폰, 촬영할 물건 한 가지',
      steps: [
        '시청자의 질문 하나를 정하고 AI와 함께 30초 분량의 대본을 세 장면으로 나눕니다.',
        '같은 동작을 멀리서 한 번, 가까이서 한 번 찍어 어느 쪽이 더 잘 보이는지 비교합니다.',
        '불필요한 구간을 자르고 자동 자막을 고친 뒤 게시 전 미리보기에서 자막이 가려지지 않는지 확인합니다.',
      ],
      examples: [
        ['공방의 손길 담기', '완성품을 먼저 보여 주고 만드는 손동작 두 컷을 이어 붙여 신제품 소개 영상을 만듭니다.'],
        ['처음 오는 사람을 위한 길 안내', '건물 입구부터 강의실까지 갈림길마다 짧게 촬영하고 방향 자막을 넣어 길 안내 영상을 만듭니다.'],
        ['체육센터 준비물 안내', '수업 가방에 준비물을 하나씩 넣으며 촬영하고 물건 이름이 등장 시점에 맞춰 뜨도록 편집합니다.'],
      ],
    },
    eng: {
      intro: 'Plan and shoot a vertical video on your phone. Use AI to refine the script and captions, then check that the story works with the sound off.',
      short: 'Shoot and edit a 30-second vertical video on a phone.',
      audience: 'Small business owners, community ambassadors and social media teams',
      needs: 'A smartphone with a video editor and one object to film',
      steps: [
        'Choose one viewer question and use AI to break a 30-second script into three shots.',
        'Film the same action in a wide shot and a close-up to see which is clearer.',
        'Trim pauses, correct automatic captions and preview the post to check that app controls leave the text visible.',
      ],
      examples: [
        ['Inside a craft workshop', 'Open with the finished piece and cut to two close-ups of the maker at work.'],
        ['Finding the classroom', 'Film each turn from the entrance to the classroom and add directions on screen.'],
        ['Packing for a sports class', 'Film each item as it goes into a gym bag and time its label to appear with it.'],
      ],
    },
  },
  {
    slug: 'ai-video-production', number: '11', group: 'CREATE',
    ko: 'AI 영상 제작 (기획 → 편집)', en: 'AI Video Production',
    kr: {
      intro: '기획안을 장면별 콘티로 옮기고 직접 찍을 장면과 AI로 만들 장면을 나눕니다. 프리미어에서 화면과 음성을 맞춰 한 편의 영상을 완성합니다.',
      short: '실사와 AI로 만든 장면을 프리미어에서 편집합니다.',
      audience: '영상 제작 담당자, 대학 교원, 지역 기록 활동가',
      needs: '프리미어를 사용할 수 있는 PC, 이어폰, 촬영 기기와 예제 영상',
      steps: [
        '대본 옆에 화면과 소리를 적고 촬영이 필요한 컷과 생성할 보조 장면을 표시합니다.',
        '촬영한 영상에 맞춰 AI 장면의 구도와 빛을 조정하고 시작 화면과 끝 화면을 비교합니다.',
        '프리미어에서 컷을 연결하고 음량과 자막을 맞춘 뒤 생성 장면과 자료 출처를 표시해 내보냅니다.',
      ],
      examples: [
        ['대학 강의의 개념 설명', '교원의 설명 영상에 눈으로 보기 어려운 작동 원리를 그린 AI 장면을 넣어 강의 영상을 편집합니다.'],
        ['지역 구술 기록', '사용 동의를 받은 인터뷰에 마을 풍경을 붙이고 AI로 재현한 장면을 따로 표시해 짧은 기록물을 만듭니다.'],
        ['기업의 제품 소개', '제품의 실제 사용 장면과 AI로 만든 도입 화면을 연결해 전시 부스에서 반복 재생할 영상을 만듭니다.'],
      ],
    },
    eng: {
      intro: 'Storyboard a production and decide what to film and what to generate. Combine footage, AI visuals and audio in Premiere to finish the video.',
      short: 'Edit live footage and AI-generated shots in Premiere.',
      audience: 'Video producers, university faculty and local history groups',
      needs: 'A computer with Premiere, earphones, a camera or phone and sample footage',
      steps: [
        'Map visuals and sound to each script section, marking live shots and generated inserts.',
        'Match the framing and lighting of generated scenes to the footage and compare the opening and closing frames.',
        'Cut the sequence in Premiere, balance audio, add captions and identify generated scenes and sources before export.',
      ],
      examples: [
        ['Lecture explainer', 'Add an AI visualization of a hidden mechanism to a recorded explanation by a lecturer.'],
        ['Local oral history', 'Pair an interview cleared for use with village footage and label AI reconstructions.'],
        ['Product showcase', 'Combine a filmed demonstration with a generated opening for a trade show video loop.'],
      ],
    },
  },
  {
    slug: 'ai-literacy', number: '12', group: 'TEACH',
    ko: 'AI 리터러시 · 윤리 · 저작권', en: 'AI Literacy · Ethics · Copyright',
    kr: {
      intro: 'AI에 자료를 넣기 전과 결과물을 공개하기 전에 무엇을 살펴야 할지 배웁니다. 개인정보, 사실관계, 이용 권한을 확인하는 절차를 사례로 연습합니다.',
      short: '개인정보와 출처, 이미지 이용 조건을 확인합니다.',
      audience: '공공기관·기업 실무자, 교직원, 문화예술인',
      needs: '인터넷이 되는 기기, 가상 문서와 출처를 확인할 수 있는 예시 자료',
      steps: [
        '예시 문서에서 개인을 알아볼 수 있는 정보와 외부에 보낼 수 없는 내용을 찾아 가립니다.',
        'AI 답변 속 주장과 수치를 원자료 및 다른 출처와 대조하고 확인이 어려운 부분은 표시합니다.',
        '이미지와 글의 출처, 이용 조건, 공개 동의 여부를 확인해 배포 전 점검표를 만듭니다.',
      ],
      examples: [
        ['공공기관 민원 문서', '가상 민원에서 이름을 지운 뒤에도 특정인을 알아볼 단서가 남는지 살펴보고 연습용 문서를 다시 씁니다.'],
        ['학교의 온라인 정보 검증', 'AI가 요약한 기사에서 숫자와 인용문을 골라 원문과 비교하고 근거를 적은 검증표를 만듭니다.'],
        ['예술단체의 전시 홍보물', '직접 찍은 사진과 제공받은 작품 이미지, AI 배경을 구분해 출처와 추가 허가가 필요한 항목을 정리합니다.'],
      ],
    },
    eng: {
      intro: 'Learn what to check before sharing material with an AI tool or publishing its output. Work through privacy, accuracy and usage rights using sample cases.',
      short: 'Check privacy, evidence and permissions in AI projects.',
      audience: 'Public and private sector staff, educators and artists',
      needs: 'An internet-connected device, fictional documents and samples with traceable sources',
      steps: [
        'Find identifying details and restricted material in a sample document and redact them.',
        'Check claims and figures against primary material and a second source. Flag anything you cannot verify.',
        'Review sources, terms of use and consent for images and text to build a publication checklist.',
      ],
      examples: [
        ['Public service correspondence', 'Rewrite a fictional complaint after finding clues that could identify someone even without a name.'],
        ['Classroom fact-checking', 'Compare figures and quotes in an AI summary with the original article and record the evidence.'],
        ['Exhibition publicity', 'List sources and permissions needed for original photos, supplied artwork and an AI background.'],
      ],
    },
  },
  {
    slug: 'writing-learning', number: '13', group: 'TEACH',
    ko: 'AI 활용 글쓰기 · 학습', en: 'Writing & Learning with AI',
    kr: {
      intro: '궁금한 점을 조사 질문으로 바꾸고 자료를 읽어 자기 말로 초안을 씁니다. AI가 되묻는 질문에 답하며 글의 빈틈과 아직 이해하지 못한 부분을 찾습니다.',
      short: '자료를 검증해 글을 쓰고 복습 질문을 만듭니다.',
      audience: '대학생, 독서모임 참여자, 글쓰기와 자기주도 학습에 관심 있는 성인',
      needs: '노트북 또는 태블릿, 읽을 자료 한 편과 짧은 메모',
      steps: [
        '독자와 궁금한 점을 정하고 AI와 함께 자료를 찾을 검색어와 조사 질문을 고릅니다.',
        '원문에서 근거를 찾아 출처와 내 생각을 구분해 적고 문단별로 초안을 씁니다.',
        'AI에게 독자 입장에서 질문을 받아 글을 고치고 자료를 덮은 채 핵심 내용을 다시 설명합니다.',
      ],
      examples: [
        ['대학생의 비교 에세이', '의견이 다른 두 글의 근거를 표로 정리하고 어느 주장에 더 설득됐는지 짧은 글로 씁니다.'],
        ['도서관 독서모임', '책에서 고른 문장과 자신의 경험을 연결해 서평을 쓰고 모임에서 나눌 토론 질문을 만듭니다.'],
        ['직무 연수 뒤 복습하기', '연수 자료를 읽고 AI에게 상황별 질문을 받아 답한 뒤 헷갈린 내용을 한 장짜리 복습 카드로 정리합니다.'],
      ],
    },
    eng: {
      intro: 'Turn a curiosity into a research question, read the sources and draft in your own words. Use follow-up questions from AI to find gaps in your writing and understanding.',
      short: 'Check sources, draft a piece and create review questions.',
      audience: 'University students, book clubs and adults interested in independent learning',
      needs: 'A laptop or tablet, a short reading and notes',
      steps: [
        'Choose a reader and a question, then use AI to explore search terms and lines of inquiry.',
        'Find supporting passages, distinguish source material from your own ideas and draft each paragraph.',
        'Ask AI to pose questions as a reader, revise the draft and explain the main points with the source closed.',
      ],
      examples: [
        ['Comparative essay', 'Map evidence from two contrasting texts and write a short argument for the more persuasive view.'],
        ['Library reading group', 'Connect a passage to a personal experience in a review and prepare discussion questions.'],
        ['Workplace learning', 'Answer AI-generated scenarios about a training session and make a review card for difficult points.'],
      ],
    },
  },
  {
    slug: 'trainer-development', number: '14', group: 'TEACH',
    ko: 'AI 강사 양성', en: 'Train the AI Trainer',
    kr: {
      intro: '수강생이 혼자 해낼 일 하나를 정하고 그 일에 맞춰 시연과 실습을 설계합니다. 짧은 모의수업을 진행한 뒤 동료가 막힌 지점을 살펴 교안을 고칩니다.',
      short: 'AI 실습 수업을 설계하고 직접 가르쳐 봅니다.',
      audience: '예비 AI 강사, 평생교육 강사, 사내 교육 담당자',
      needs: '노트북, 가르치고 싶은 주제와 예시 자료, 화면을 공유할 환경',
      steps: [
        '수강생의 경험과 기기 환경을 파악하고 수업이 끝나면 확인할 결과물을 정합니다.',
        '강사가 보여 줄 단계와 학습자가 해 볼 단계를 나누고 접속이 어려울 때 쓸 자료를 준비합니다.',
        '동료에게 짧게 가르쳐 보고 설명이 길어진 곳과 실습이 멈춘 곳을 찾아 교안을 수정합니다.',
      ],
      examples: [
        ['평생학습관 스마트폰 수업', '다른 기종에서 메뉴가 달라지는 상황을 연습하고 수강생이 집에서 다시 볼 큰 글씨 안내서를 만듭니다.'],
        ['사내 강사의 문서 실습', '가상 회의록으로 10분 시연을 진행하고 직원이 혼자 작성한 보고서를 살펴볼 평가 기준을 정합니다.'],
        ['진로 강사의 모둠 수업', '학생들이 질문을 만들고 서로 답하는 활동을 시연한 뒤 모둠별 역할표와 시간 배분표를 완성합니다.'],
      ],
    },
    eng: {
      intro: 'Choose one task learners should complete independently and plan a demonstration and practice activity. Teach a short lesson and revise it where peers got stuck.',
      short: 'Design, teach and refine a hands-on AI lesson.',
      audience: 'Aspiring AI instructors, adult educators and in-house trainers',
      needs: 'A laptop, a topic to teach, sample materials and a way to share your screen',
      steps: [
        'Check learners’ experience and devices, then choose a deliverable that shows what they can do.',
        'Separate instructor demonstrations from learner practice and prepare a backup for connection issues.',
        'Teach a short lesson to peers and revise lengthy explanations and steps that interrupted practice.',
      ],
      examples: [
        ['Community smartphone class', 'Practice explaining different phone menus and design a large-print guide for use at home.'],
        ['In-house document workshop', 'Run a ten-minute demonstration with fictional meeting notes and define how to assess an independent report.'],
        ['Group career workshop', 'Try a peer question activity, then prepare a group role sheet and a schedule.'],
      ],
    },
  },
]
