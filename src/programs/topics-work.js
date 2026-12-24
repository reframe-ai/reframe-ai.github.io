// 과정명과 번호는 법인 홈페이지의 교육 분야를 따릅니다. 예시는 협의 가능한 수업안입니다.
export const workTopics = [
  {
    slug: 'generative-ai', number: '01', group: 'WORK',
    ko: '생성형 AI 업무 활용', en: 'Gen AI for Work',
    kr: {
      intro: '회의 메모와 업무 자료를 바탕으로 보고서, 공문, 메일 초안을 작성합니다. AI가 잘못 옮긴 수치와 원문에 없는 내용을 찾아 직접 고칩니다.',
      short: '업무 자료를 문서로 옮기고 초안을 원문과 대조하는 법을 배웁니다.',
      audience: '공공기관·기업 실무자, 행정과 대외 업무를 맡은 직원',
      needs: '노트북, 기관에서 허용한 생성형 AI, 연습용 업무 문서',
      steps: [
        '문서를 읽을 사람과 작성 목적을 정하고 입력할 수 있는 자료를 고릅니다.',
        '원문에서 핵심 사실을 뽑아 보고서나 메일의 형식에 맞춰 초안을 만듭니다.',
        '날짜, 수치, 담당자와 근거 문장을 대조한 뒤 읽는 사람이 할 일을 분명하게 씁니다.',
      ],
      examples: [
        ['공공기관 회의 결과 보고', '가상의 회의록에서 결정 사항과 논의 중인 안건을 나눠 다음 업무가 보이는 보고서 한 장을 만듭니다.'],
        ['기업 휴가 전 인수인계', '진행 중인 업무 메모를 기한별로 정리해 자리를 비운 동안 동료가 확인할 인수인계 메일을 씁니다.'],
        ['대학 행사 보도자료', '행사 계획서에서 대상과 일정을 뽑아 제목과 첫 문단을 쓰고, 확정 전인 내용은 확인 목록으로 옮깁니다.'],
      ],
    },
    eng: {
      intro: 'Draft reports, official letters and emails from notes and source documents. Spot incorrect figures and unsupported details, then edit the draft yourself.',
      short: 'Draft work documents and check them against the source.',
      audience: 'Public agency staff, business teams, administrators and communications officers',
      needs: 'Laptop, an approved AI service and sample work documents',
      steps: [
        'Identify the reader and the purpose, then choose materials you are allowed to share.',
        'Extract the key facts and arrange them as a report or email.',
        'Check dates, numbers and responsibilities against the source and make the next action clear.',
      ],
      examples: [
        ['A public agency meeting brief', 'Turn fictional minutes into a one-page brief that separates decisions from open issues and lists the next steps.'],
        ['A handover before leave', 'Sort ongoing work by deadline and draft a handover email that tells colleagues what to check during your absence.'],
        ['A university press release', 'Use an event plan to draft a headline and opening paragraph. List details that still need confirmation.'],
      ],
    },
  },
  {
    slug: 'prompt-engineering', number: '02', group: 'WORK',
    ko: '프롬프트 엔지니어링', en: 'Prompt Engineering',
    kr: {
      intro: '같은 자료를 두고 질문을 바꾸면 답이 어떻게 달라지는지 비교합니다. 배경, 목적, 요청, 출력 형식을 갖춘 질문을 만들고 내 업무에 맞는지 시험합니다.',
      short: '네 가지 요소로 질문을 설계하고 답변을 비교하며 다듬습니다.',
      audience: '생성형 AI 사용자, 기획·홍보 담당자, 교사와 강사',
      needs: '노트북 또는 태블릿, 생성형 AI 계정, 연습할 업무 주제 한 가지',
      steps: [
        '평소 쓰는 짧은 질문에 대한 답에서 부족하거나 지나치게 넓은 부분을 찾습니다.',
        '누구를 위해 무엇을 할지 정한 뒤 요청할 작업과 답변 형식을 구체적으로 적습니다.',
        '한 번에 조건 하나씩 바꾸며 결과를 비교하고 다음에도 쓸 질문 서식을 저장합니다.',
      ],
      examples: [
        ['도서관 독서 모임 안내', '같은 모집 공고를 처음 오는 분과 기존 회원에게 맞춰 다시 쓰고, 두 안내문에 꼭 남길 정보를 정합니다.'],
        ['기업 제안서 검토', '납품 제안서의 일정과 비용을 비교할 기준을 만들어 AI가 빠진 항목을 표시하도록 검토용 질문을 설계합니다.'],
        ['평생교육 강사의 수업 질문', '한 가지 주제로 경험을 묻는 질문과 의견을 나눌 질문을 따로 만들어 수업 도입용 질문 카드를 완성합니다.'],
      ],
    },
    eng: {
      intro: 'Compare answers to different prompts using the same source material. Build a prompt around context, goal, task and format, then test how well it fits your work.',
      short: 'Design a four-part prompt and refine it by comparing answers.',
      audience: 'AI users, planners, communications teams and educators',
      needs: 'Laptop or tablet, access to a generative AI service and a task to practice',
      steps: [
        'Try a short everyday prompt and identify gaps or overly broad parts of the answer.',
        'Name the audience and goal, then specify the task and the format you need.',
        'Change one condition at a time, compare results and save a reusable prompt.',
      ],
      examples: [
        ['Library book club invitations', 'Adapt a notice for first-time and returning readers and decide which details both versions must retain.'],
        ['A supplier proposal review', 'Set criteria for costs and schedules, then design a prompt that flags missing details in supplier proposals.'],
        ['Discussion starters for adult learners', 'Write separate questions about experience and opinion on the same topic and turn them into opening discussion cards.'],
      ],
    },
  },
  {
    slug: 'data-visualization', number: '03', group: 'WORK',
    ko: 'AI 데이터 분석 · 시각화', en: 'AI Data Analysis · Visualization',
    kr: {
      intro: '엑셀과 구글 시트에서 표기 방식이 다른 값과 빈칸을 정리합니다. AI와 함께 질문에 맞는 차트를 고르고 집계 결과가 맞는지 원자료로 확인합니다.',
      short: '엑셀과 구글 시트의 자료를 정리하고 비교할 숫자를 차트로 보여 줍니다.',
      audience: '교육·사업 실적 담당자, 소상공인과 여성기업인, 설문 조사 실무자',
      needs: '노트북, 엑셀 또는 구글 시트, 연습용 표와 영수증 이미지',
      steps: [
        '원본을 따로 보관하고 날짜, 금액, 항목 이름의 표기 기준을 정합니다.',
        'AI가 제안한 분류와 수식을 표에 적용하고 중복이나 누락으로 합계가 달라졌는지 확인합니다.',
        '비교하려는 숫자에 맞춰 차트를 만들고 자료에서 읽을 수 있는 결론을 한 문장으로 씁니다.',
      ],
      examples: [
        ['소상공인 지출 장부', '연습용 영수증을 날짜와 거래처별로 정리하고 같은 거래를 두 번 센 곳을 찾아 월별 지출 차트를 만듭니다.'],
        ['평생학습관 시간대 설문', '자유롭게 쓴 수강 희망 시간을 분류해 막대그래프로 나타내고 응답하지 않은 인원도 함께 표시합니다.'],
        ['기업 월간 실적 대시보드', '팀별 목표와 실적을 비교해 달성률을 계산하고 기간을 바꿔 살펴볼 수 있는 요약 화면을 구성합니다.'],
      ],
    },
    eng: {
      intro: 'Clean inconsistent entries and blanks in Excel or Google Sheets. Choose a chart with AI and check its totals against the original records.',
      short: 'Clean spreadsheet data and visualize meaningful comparisons.',
      audience: 'Program coordinators, small business owners, women entrepreneurs and survey teams',
      needs: 'Laptop, Excel or Google Sheets, sample data and receipt images',
      steps: [
        'Keep an original copy and agree on consistent dates, amounts and labels.',
        'Apply suggested categories and formulas, then check whether missing or duplicate entries changed the totals.',
        'Choose a chart for the comparison and write one conclusion the data supports.',
      ],
      examples: [
        ['A small shop expense ledger', 'Organize sample receipts by date and supplier, find duplicate transactions and chart monthly expenses.'],
        ['A learning center schedule survey', 'Group free-text answers about class times, compare them in a bar chart and show how many people skipped the question.'],
        ['A monthly business dashboard', 'Compare each team’s results with its targets and build a summary that can be filtered by period.'],
      ],
    },
  },
  {
    slug: 'no-code-automation', number: '04', group: 'WORK',
    ko: '노코드 업무 자동화', en: 'No-code Automation',
    kr: {
      intro: '매주 반복하는 업무를 작은 단계로 나누고 코딩 없이 설문, 표, 메일을 연결합니다. 중복 신청이나 빈칸처럼 담당자의 확인이 필요한 경우도 직접 시험합니다.',
      short: '반복 업무를 자동으로 처리하고 예외 상황은 검토할 수 있게 설정합니다.',
      audience: '기업 인사·총무팀, 행사 운영자, 접수와 자료 취합을 맡은 실무자',
      needs: '노트북, 기관에서 허용한 자동화 도구와 연습용 계정',
      steps: [
        '작업을 시작하는 신호와 필요한 자료, 마지막에 남길 결과를 순서대로 적습니다.',
        '입력값에 따라 처리 방법을 나누고 새 응답이 도착하면 다음 작업이 시작되도록 연결합니다.',
        '중복과 누락이 있는 예제로 흐름을 시험하고 잘못됐을 때 멈추는 방법을 익힙니다.',
      ],
      examples: [
        ['사내 연수 신청 접수', '신청서를 명단과 연결해 확인 메일 초안을 만들고 같은 번호로 두 번 신청한 경우에는 발송을 보류합니다.'],
        ['학교 기자재 대여 관리', '반납 예정일이 지난 대여 건을 모아 담당자가 매일 확인할 수 있는 미반납 목록을 만듭니다.'],
        ['복지관 주간 활동 보고', '프로그램별 실습용 활동 일지를 한 표에 모아 이번 주 참여 인원과 기록이 빠진 활동을 요약합니다.'],
      ],
    },
    eng: {
      intro: 'Break a weekly task into steps and connect forms, spreadsheets and email without code. Test what happens when a duplicate or missing value needs human review.',
      short: 'Automate routine tasks and route exceptions to a person.',
      audience: 'HR teams, office managers, event coordinators and registration staff',
      needs: 'Laptop, an approved automation tool and practice accounts',
      steps: [
        'Map the trigger, the inputs and the result you need at the end.',
        'Set conditions for different inputs and connect a new response to the next action.',
        'Test duplicate and incomplete records and learn how to pause the workflow.',
      ],
      examples: [
        ['Staff training registration', 'Connect a form to a roster and draft confirmation emails. Hold duplicate submissions for review.'],
        ['School equipment loans', 'Collect overdue loans in a daily list for the staff member responsible for returns.'],
        ['A community center weekly report', 'Combine sample activity logs and summarize attendance and missing reports for the week.'],
      ],
    },
  },
  {
    slug: 'vibe-coding', number: '05', group: 'BUILD',
    ko: '바이브코딩 (웹/앱 만들기)', en: 'Vibe Coding (Web/App)',
    kr: {
      intro: '만들고 싶은 웹앱을 말로 설명하고 Claude와 함께 작동하는 화면으로 옮깁니다. 휴대폰에서 직접 써 보며 오류를 고치고 공개 범위를 정해 공유합니다.',
      short: '웹앱을 말로 설계하고 실제 기기에서 시험한 뒤 공유하는 법을 익힙니다.',
      audience: '웹 개발이 처음인 교사·진로강사, 기관 실무자, 학생 프로젝트 팀',
      needs: '노트북, Claude 실습 계정, 테스트용 휴대폰과 허용된 배포 환경',
      steps: [
        '사용자가 화면에서 할 한 가지 일을 정하고 첫 화면부터 결과 화면까지 그려 봅니다.',
        '기능을 하나씩 설명해 웹앱을 만들고 입력값에 따라 원하는 결과가 나오는지 확인합니다.',
        '휴대폰으로 화면과 버튼을 점검하고 저장되는 정보와 접근 권한을 살펴본 뒤 시험용 링크를 공유합니다.',
      ],
      examples: [
        ['진로 체험 설문 웹앱', '학생이 해 보고 싶은 일을 고르면 응답이 모이는 설문 화면을 만들고 가상 응답으로 모둠별 결과를 확인합니다.'],
        ['지역아동센터 복습 퀴즈', '문제를 풀면 바로 해설을 보여 주는 퀴즈를 만들고 틀린 문제만 다시 풀 수 있는 기능을 덧붙입니다.'],
        ['특성화고 나들이 장소 찾기', '반려동물과 갈 수 있는 장소의 공개 자료를 이용해 지역과 이용 조건에 맞는 곳을 찾는 화면을 만듭니다.'],
      ],
    },
    eng: {
      intro: 'Describe a web app in everyday language and build a working version with Claude. Test it on a phone, fix problems and choose who can use the shared link.',
      short: 'Plan a web app in words, test it on a device and share it.',
      audience: 'Teachers, career educators, agency staff and student teams new to web development',
      needs: 'Laptop, a Claude practice account, a phone and an approved hosting environment',
      steps: [
        'Choose one task and sketch the screens from the first action to the result.',
        'Describe one feature at a time and check the output for different inputs.',
        'Test buttons and layouts on a phone, review stored data and permissions, then share a test link.',
      ],
      examples: [
        ['A career exploration survey', 'Build a survey about jobs students would like to try and test the group results with fictional responses.'],
        ['A quiz for an after-school center', 'Show a short explanation after each answer and let learners retry just the questions they missed.'],
        ['A vocational school trip finder', 'Use public listings of pet-friendly destinations to build a search by area and visitor requirements.'],
      ],
    },
  },
  {
    slug: 'ai-agents', number: '06', group: 'BUILD',
    ko: 'AI 에이전트 구축 · 활용', en: 'AI Agents',
    kr: {
      intro: '팀이 자주 받는 요청을 골라 AI 에이전트가 참고할 자료와 판단 기준을 정합니다. 답을 찾지 못했을 때 담당자에게 확인을 요청하도록 설계합니다.',
      short: '반복 업무를 맡길 AI 에이전트를 만들고 답변의 근거와 한계를 점검합니다.',
      audience: '고객 지원·사내 교육·사업 운영 담당자, 생성형 AI를 사용해 본 실무자',
      needs: '노트북, 에이전트를 만들 수 있는 실습 계정, 예시 업무 지침과 질문 목록',
      steps: [
        '반복되는 요청을 모아 AI가 맡을 일과 담당자가 직접 결정할 일을 나눕니다.',
        '허용된 참고 자료를 연결하고 답변 형식, 출처 표시, 추가 질문이 필요한 조건을 정합니다.',
        '자료에 답이 없거나 두 문서의 내용이 서로 다를 때 어떻게 대답하는지 확인하고 지침을 고칩니다.',
      ],
      examples: [
        ['교육원 수강 문의 도우미', '모집 안내문을 근거로 준비물과 신청 방법을 안내하고 남은 자리처럼 바뀌는 정보는 담당자에게 연결합니다.'],
        ['기업 신입 직원 업무 안내', '가상의 사내 안내서에서 출장 신청 절차를 찾아 순서와 근거 쪽수를 제시하는 도우미를 만듭니다.'],
        ['지역 재단 공모 서류 점검', '공고와 예시 신청서를 대조해 빠진 첨부 자료를 표시하고 해석이 필요한 조건은 검토할 질문으로 남깁니다.'],
      ],
    },
    eng: {
      intro: 'Choose a recurring request and define which sources and rules an AI agent should use. Teach it to ask for human review when the evidence runs out.',
      short: 'Build an agent for routine requests and test its limits.',
      audience: 'Customer support, staff development and program teams with some generative AI experience',
      needs: 'Laptop, a practice account with agent-building access, sample guidelines and test questions',
      steps: [
        'Group recurring requests and decide which decisions must stay with a person.',
        'Connect approved sources and specify a reply format, citations and when to ask a follow-up question.',
        'Try questions with clear, missing and conflicting evidence. Compare answers and refine the instructions.',
      ],
      examples: [
        ['A course information assistant', 'Answer questions about materials and registration from a course notice and refer changing details such as available places to staff.'],
        ['An employee onboarding guide', 'Use a sample handbook to explain how to request business travel and cite the relevant page for each step.'],
        ['A grant application checklist', 'Compare an example application with a call for proposals, flag missing files and list conditions that need human interpretation.'],
      ],
    },
  },
  {
    slug: 'google-workspace', number: '07', group: 'BUILD',
    ko: 'Google AI 워크스페이스 활용', en: 'Google AI Workspace',
    kr: {
      intro: '구글 드라이브에 모은 자료를 NotebookLM으로 읽고 Gemini로 공동 문서 초안을 만듭니다. 설문 응답을 시트에 모아 팀이 함께 검토할 자료로 정리합니다.',
      short: '구글 문서와 설문 응답을 연결하고 원자료를 확인하며 팀 보고서를 씁니다.',
      audience: 'Google Workspace를 사용하는 학교·기업·기관의 협업 팀',
      needs: '노트북, 실습용 구글 계정, Gemini와 NotebookLM 사용 권한',
      steps: [
        '드라이브에 예제 문서를 모으고 공유 폴더의 열람 권한과 편집 권한을 나눕니다.',
        'NotebookLM의 답변에 표시된 근거를 원문에서 확인하고 Gemini와 함께 문서 초안을 작성합니다.',
        '구글 설문지의 응답을 시트로 받아 요약표를 만들고 팀원과 문서에서 의견을 주고받습니다.',
      ],
      examples: [
        ['학교 학부모 설명회 준비', '학교 안내 자료와 사전 질문을 모아 자주 묻는 내용을 정리하고 근거가 담긴 답변지를 함께 편집합니다.'],
        ['기업 실무 회의 후속 관리', '회의 자료에서 할 일을 뽑아 담당자와 기한을 기록할 시트를 만들고 확인이 필요한 항목에 댓글을 남깁니다.'],
        ['시민대학 강좌 기획', '지난 강의 자료와 예시 수요 조사를 함께 검토해 다음 강좌에서 다룰 주제와 선정 이유를 문서로 정리합니다.'],
      ],
    },
    eng: {
      intro: 'Review Drive materials with NotebookLM and draft a shared document with Gemini. Gather form responses in Sheets and prepare a summary for the team.',
      short: 'Connect forms and documents to write a team report backed by sources.',
      audience: 'School, business and agency teams using Google Workspace',
      needs: 'Laptop, a practice Google account and access to Gemini and NotebookLM',
      steps: [
        'Organize sample documents in Drive and assign viewing and editing permissions.',
        'Check NotebookLM citations against the source and draft a document with Gemini.',
        'Send Google Forms responses to Sheets, build a summary and exchange comments in the shared document.',
      ],
      examples: [
        ['A school meeting for parents', 'Combine school notices and advance questions, then co-edit an answer sheet with references to the source material.'],
        ['Business meeting follow-up', 'Extract tasks from meeting notes, create a sheet for owners and deadlines and comment on items awaiting confirmation.'],
        ['Community education planning', 'Review past teaching materials and a sample needs survey, then write up possible topics for the next course and the reasons for choosing them.'],
      ],
    },
  },
  {
    slug: 'claude', number: '08', group: 'BUILD',
    ko: 'Claude 마스터', en: 'Claude Master',
    kr: {
      intro: 'Claude에서 여러 파일을 다루는 일과 웹 화면을 고치는 일을 나눠 실습합니다. 반복할 작업을 스킬로 정리하고 외부 도구에 허용할 권한을 점검합니다.',
      short: 'Claude로 문서를 정리하고 반복 작업을 스킬로 만들어 웹 화면까지 다듬습니다.',
      audience: 'Claude 활용을 넓히려는 기획자, 교육 콘텐츠 제작자, 업무 도구 개발 입문자',
      needs: '프로그램 설치가 가능한 노트북, 실습 기능을 지원하는 Claude 계정, 예제 파일 사본',
      steps: [
        'Claude 데스크톱을 설정하고 Cowork에 연습 폴더만 연결해 여러 파일의 내용을 비교합니다.',
        '반복할 작업 순서와 결과물 견본을 스킬로 정리하고 MCP로 외부 도구를 연결할 때 필요한 권한을 살핍니다.',
        'Claude Code로 예제 웹페이지의 글자 크기와 배치를 수정하고 변경 전후를 비교합니다.',
      ],
      examples: [
        ['기획팀 주간 보고서 정리', 'Cowork와 함께 여러 부서의 예제 보고서를 읽고 중복된 일정과 확인이 필요한 숫자를 표로 정리합니다.'],
        ['강사 모임의 교안 제작 스킬', '학습 목표와 예시를 넣으면 같은 순서로 실습 안내서가 나오도록 스킬을 만들고 다른 주제로 시험합니다.'],
        ['기관 행사 페이지 디자인', 'Claude Code로 모바일 화면에서 잘리는 행사 제목을 고치고 참가 신청 버튼을 찾기 쉬운 곳으로 옮깁니다.'],
      ],
    },
    eng: {
      intro: 'Practice reviewing files and editing a web page in Claude. Turn recurring work into a skill and check the permissions needed for external tools.',
      short: 'Organize files, build reusable skills and refine a web page with Claude.',
      audience: 'Planners, course designers and beginners building tools with Claude',
      needs: 'Laptop with installation rights, a Claude account with the required features and copies of sample files',
      steps: [
        'Set up Claude Desktop and give Cowork access to a practice folder to compare several files.',
        'Create a skill from repeatable steps and a sample output. Review the permissions needed for an MCP connection.',
        'Use Claude Code to adjust type size and layout on a sample page and compare the result with the original.',
      ],
      examples: [
        ['A planning team weekly report', 'Use Cowork to compare sample department reports and list overlapping dates and figures that need checking.'],
        ['A lesson planning skill', 'Build a skill that turns objectives and examples into a consistent practice guide, then test it on a new topic.'],
        ['An event page for mobile visitors', 'Use Claude Code to fix a clipped event title and move the registration button to an easier-to-find spot.'],
      ],
    },
  },
]
