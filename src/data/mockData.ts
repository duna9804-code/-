import { 
  WeeklySchedule, 
  NoticeItem, 
  TextbookChapter, 
  SimulationInfo, 
  WorksheetItem, 
  QuizQuestion, 
  GalleryItem,
  ChemistryFormula,
  PastExamItem,
  CurrentAffairArticle,
  QnaPost,
  ClassFeedbackItem
} from '../types';

export const WEEKLY_SCHEDULES: WeeklySchedule[] = [
  {
    week: 1,
    dateRange: '08.18 ~ 08.24',
    chapter: '1단원. 화학의 언어',
    topic: '2학기 개학 & 화학과 우리 생활 (현대 과학·기술·사회 기여)',
    learningObjectives: [
      '2022 개정 고등학교 화학 교육과정 안내 및 평가 계획',
      '역사 속 화학 발전(증기기관, 알루미늄 제련, 암모니아 합성, 나일론·합성수지, 강철·시멘트·유리)과 현대 첨단 기술(반도체 규소 웨이퍼, 리튬 이온 전지, OLED, 신약, 아라미드 소방복)의 연계 이해'
    ],
    keyKeywords: ['2022 개정', '반도체 Si', '리튬 이온 전지', 'OLED', '합성 의약품', '재료 공학'],
    worksheetId: 'ws-1',
    isCurrentWeek: false
  },
  {
    week: 2,
    dateRange: '08.25 ~ 08.31',
    chapter: '1단원. 화학의 언어',
    topic: '물질 양의 단위 몰(mol) & 화학 반응의 양적 관계',
    learningObjectives: [
      '아보가드로수(6.02×10²³)와 몰(mol), 원자량(¹²C=12 기준), 몰질량(g/mol), 0℃ 1기압 기체 1몰 부피 22.4 L',
      '화학 반응식 완성 4단계와 계수비=몰비=부피비, 탄산칼슘과 묽은 염산의 양적 관계 실험'
    ],
    keyKeywords: ['아보가드로수', '몰질량', '기체 22.4 L', '계수비=몰비', '탄산칼슘 반응'],
    simulationId: 'mole',
    worksheetId: 'ws-1',
    isCurrentWeek: false
  },
  {
    week: 3,
    dateRange: '09.01 ~ 09.07',
    chapter: '2단원. 물질의 구조와 성질',
    topic: '화학 결합의 전기적 성질 & 전기음성도와 결합의 극성',
    learningObjectives: [
      '물의 전기 분해 실험을 통한 공유 결합 전자 관여 증명 (수소:산소 = 2:1 부피비)',
      '폴링의 전기음성도 주기성과 쌍극자 모멘트(정성적)를 이용한 극성/무극성 공유 결합 판단'
    ],
    keyKeywords: ['물의 전기 분해', '공유 결합', '전기음성도', '쌍극자 모멘트', '결합의 극성'],
    simulationId: 'vsepr',
    worksheetId: 'ws-2',
    isCurrentWeek: true
  },
  {
    week: 4,
    dateRange: '09.08 ~ 09.14',
    chapter: '2단원. 물질의 구조와 성질',
    topic: '루이스 전자점식, 전자쌍 반발 이론(VSEPR) & 분자의 구조와 성질',
    learningObjectives: [
      '원자가 전자 루이스 전자점식 표현과 옥텟 규칙(Be, B 예외)',
      'VSEPR에 따른 분자 구조(BeF₂ 선형, BF₃ 평면삼각형, CH₄ 정사면체, NH₃ 삼각뿔, H₂O 굽은형)와 결합각',
      '극성/무극성 분자 판별과 물질의 성질(대전체 끌림, 용해성 Like dissolves like, 온실 기체)'
    ],
    keyKeywords: ['루이스 전자점식', 'VSEPR', '결합각', '극성 분자', '용해성', '온실기체'],
    simulationId: 'vsepr',
    worksheetId: 'ws-2',
    isCurrentWeek: false
  },
  {
    week: 5,
    dateRange: '09.15 ~ 09.21',
    chapter: '3단원. 화학 평형',
    topic: '가역 반응과 동적 평형 & 평형 상수(K)와 반응 지수(Q)',
    learningObjectives: [
      '가역 반응에서 정반응 속도=역반응 속도인 동적 평형 상태 이해 (NO₂ ⇌ N₂O₄ 색 변화, 석회 동굴)',
      '농도 자료를 통한 평형 상수 K 식 유도 (순수 고체/액체 제외) 및 반응 지수 Q와의 비교를 통한 진행 방향 예측'
    ],
    keyKeywords: ['가역 반응', '동적 평형', '평형 상수(K)', '반응 지수(Q)', '진행 방향 예측'],
    simulationId: 'equilibrium',
    worksheetId: 'ws-3',
    isCurrentWeek: false
  },
  {
    week: 6,
    dateRange: '09.22 ~ 09.28',
    chapter: '3단원. 화학 평형',
    topic: '화학 평형 이동 (르샤틀리에 원리) & 일상생활·산업 현장 적용',
    learningObjectives: [
      '농도, 압력, 온도 변화에 따른 르샤틀리에 원리와 평형 이동 방향 분석',
      '하버-보슈 암모니아 합성 공정의 수득률 최적화 및 헤모글로빈 산소 운반 평형 해석'
    ],
    keyKeywords: ['르샤틀리에 원리', '농도/압력/온도 평형 이동', '암모니아 수득률', '헤모글로빈'],
    simulationId: 'equilibrium',
    worksheetId: 'ws-3',
    isCurrentWeek: false
  },
  {
    week: 7,
    dateRange: '10.05 ~ 10.11',
    chapter: '4단원. 역동적인 화학 반응',
    topic: '용액의 몰농도(M)와 표준 용액 제조 & 물의 자동 이온화와 pH',
    learningObjectives: [
      '몰농도(M = mol/L)의 의미와 부피 플라스크 0.1 M 표준 용액 제조 4단계 및 희석(M₁V₁ = M₂V₂)',
      '물의 자동 이온화 평형(Kw = 1.0×10⁻¹⁴, 25℃)과 수소 이온 농도 지수 pH = -log[H₃O⁺], pH+pOH=14.00'
    ],
    keyKeywords: ['몰농도(M)', '부피 플라스크', '표준 용액 제조', 'Kw = 10⁻¹⁴', 'pH와 pOH'],
    simulationId: 'titration',
    worksheetId: 'ws-4',
    isCurrentWeek: false
  },
  {
    week: 8,
    dateRange: '10.12 ~ 10.18',
    chapter: '4단원. 역동적인 화학 반응',
    topic: '산·염기 중화 반응의 양적 관계와 중화 적정 실험',
    learningObjectives: [
      '알짜 이온 반응식(H⁺ + OH⁻ → H₂O)과 중화 반응 양적 관계 공식 (n₁M₁V₁ = n₂M₂V₂)',
      '뷰렛, 피펫, 페놀프탈레인 지시약을 이용한 식초 속 아세트산 함량 정량 분석 중화 적정 실험 및 토양 산성화 소석회 중화'
    ],
    keyKeywords: ['n₁M₁V₁ = n₂M₂V₂', '중화 적정', '뷰렛/피펫', '페놀프탈레인', '식초 아세트산 함량'],
    simulationId: 'titration',
    worksheetId: 'ws-4',
    isCurrentWeek: false
  }
];

export const NOTICES: NoticeItem[] = [
  {
    id: 'n-1',
    category: '공지',
    title: '🎉 2022 개정 교육과정 고등학교 화학 스마트 러닝 허브 오픈 (장광익 선생님)',
    content: '2022 개정 교육과정 성취기준에 맞추어 1단원(화학의 언어), 2단원(물질의 구조와 성질), 3단원(화학 평형), 4단원(역동적인 화학 반응)으로 완벽 개편되었습니다.',
    date: '2026.08.18',
    dDay: '1주차',
    badgeColor: 'bg-teal-500/10 text-teal-700 border-teal-200',
    author: '화학교사 장광익',
    isImportant: true,
    linkTab: 'home'
  },
  {
    id: 'n-2',
    category: '자료',
    title: '🧪 [장광익 선생님 Netlify 배포작 & 단원별 가상 실험실] 연동 안내',
    content: '선생님이 배포한 실시간 Netlify 실험실과 1~4단원 핵심 인터랙티브 시뮬레이터를 자료실에서 직접 조작하고 탐구 보고서로 연계할 수 있습니다.',
    date: '2026.08.17',
    badgeColor: 'bg-indigo-500/10 text-indigo-700 border-indigo-200',
    author: '화학교사 장광익',
    isImportant: true,
    linkTab: 'resources'
  },
  {
    id: 'n-3',
    category: '공지',
    title: '🔐 [학생 승인제 & 구글 로그인 관리 시스템] 안내',
    content: '학생 여러분은 구글 로그인 후 교사 승인을 받아 학습 자료를 이용할 수 있으며, 교사 계정(duna9804@gmail.com)은 전체 콘텐츠 관리 및 학생 승인 패널을 지원합니다.',
    date: '2026.08.16',
    badgeColor: 'bg-emerald-500/10 text-emerald-700 border-emerald-200',
    author: '화학교사 장광익',
    isImportant: true,
    linkTab: 'home'
  },
  {
    id: 'n-4',
    category: '퀴즈',
    title: '📰 [2022 개정 성취기준 연계 시사 이슈 & 학술 논문] 코너',
    content: '알파폴드3 분자 구조, CCUS 탄소포집 르샤틀리에 평형, 그린수소 수전해, 바이오플라스틱 등 학생부 세특 심화 탐구 기사가 탑재되었습니다.',
    date: '2026.08.15',
    badgeColor: 'bg-amber-500/10 text-amber-700 border-amber-200',
    author: '화학교사 장광익',
    isImportant: false,
    linkTab: 'currentAffairs'
  }
];

export const TEXTBOOKS: TextbookChapter[] = [
  {
    id: 'tb-1',
    chapterNum: 1,
    title: 'I. 화학의 언어',
    subtopics: [
      '01. 화학과 우리 생활 (역사 속·현대 사회 발전에 기여한 화학, 반도체·배터리·OLED·신약)',
      '02. 물질 양의 단위, 몰 (아보가드로수 6.02×10²³, 원자량, 몰질량 g/mol, 기체 22.4 L, SI 단위계)',
      '03. 화학 반응의 양적 관계 (화학 반응식 4단계, 계수비=몰비=부피비, 질량비 계산, 탄산칼슘 반응)'
    ],
    pageRange: 'p.14 ~ p.51',
    fileSize: '18.4 MB',
    previewUrl: 'https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?w=600&auto=format&fit=crop&q=80',
    summaryHighlights: [
      '• 2022 개정 핵심: 의식주 중심에서 현대 과학·기술·사회(반도체 규소 웨이퍼, 전기차 리튬 이온 전지, OLED, 합성 의약품) 기여 중심으로 전면 개편',
      '• 몰(mol)의 정의: 아보가드로수(NA = 6.02×10²³개)를 물질의 양을 세는 표준 묶음 단위로 규정',
      '• 몰질량: 원자량에 g을 붙인 값(g/mol)이며, 기체 1몰의 부피는 0℃, 1기압에서 22.4 L',
      '• 화학 반응식 양적 관계: 계수비 = 반응 몰수비 = 분자수비 = 기체 부피비 (질량비는 몰질량을 곱해 계산)'
    ]
  },
  {
    id: 'tb-2',
    chapterNum: 2,
    title: 'II. 물질의 구조와 성질',
    subtopics: [
      '01. 화학 결합의 전기적 성질 (물의 전기 분해 실험, 전자의 화학 결합 관여)',
      '02. 전기음성도와 결합의 극성 (폴링의 전기음성도 주기성, 쌍극자 모멘트와 극성/무극성 공유 결합)',
      '03. 루이스 전자점식과 분자의 구조 (원자가 전자, VSEPR 이론, 결합각 BeF₂·BF₃·CH₄·NH₃·H₂O)',
      '04. 분자의 구조와 물질의 성질 (극성/무극성 분자, 대전체 끌림, 용해성 Like dissolves like, 온실기체)'
    ],
    pageRange: 'p.52 ~ p.89',
    fileSize: '22.1 MB',
    previewUrl: 'https://images.unsplash.com/photo-1532094349884-543bc11b234d?w=600&auto=format&fit=crop&q=80',
    summaryHighlights: [
      '• 2022 개정 핵심: 원자 모형·오비탈을 덜어내고 "화학 결합의 전기적 성질과 분자의 3D 구조 및 극성·물질의 성질"에 집중',
      '• 물의 전기 분해: (-)극 수소 기체(2부피), (+)극 산소 기체(1부피) 발생 → 전자가 화학 결합에 관여함 증명',
      '• 전기음성도: F(4.0) 기준, 같은 주기에서 원자번호 클수록 증가, 같은 족에서 원자번호 클수록 감소',
      '• VSEPR 결합각: CH₄(109.5° 정사면체), NH₃(107° 삼각뿔), H₂O(104.5° 굽은형), BF₃(120° 평면삼각형), BeF₂(180° 선형)',
      '• 극성 판별: 쌍극자 모멘트 벡터 합이 0이면 무극성 분자(대칭), 0이 아니면 극성 분자(비대칭)'
    ]
  },
  {
    id: 'tb-3',
    chapterNum: 3,
    title: 'III. 화학 평형',
    subtopics: [
      '01. 화학 평형 (가역 반응과 비가역 반응, 동적 평형 상태, NO₂ ⇌ N₂O₄ 색 변화, 석회 동굴)',
      '02. 평형 상수와 반응의 진행 방향 (평형 상수 K식 유도, 반응 지수 Q와 K 비교로 반응 방향 예측)',
      '03. 화학 평형 이동 (르샤틀리에 원리, 농도·압력·온도 변화와 평형 이동, 하버-보슈 암모니아 수득률, 헤모글로빈)'
    ],
    pageRange: 'p.90 ~ p.129',
    fileSize: '25.6 MB',
    previewUrl: 'https://images.unsplash.com/photo-1607968565043-36af90dde238?w=600&auto=format&fit=crop&q=80',
    summaryHighlights: [
      '• 2022 개정 핵심: 기존 화학 II의 핵심 개념(가역 반응, 동적 평형, 평형 상수 K, 르샤틀리에 원리)이 화학(2학년)으로 통합 편성',
      '• 동적 평형: 정반응 속도 = 역반응 속도로 겉보기에는 반응이 멈춘 것처럼 보이나 양방향 반응이 끊임없이 일어남',
      '• 평형 상수 K: K = [C]^c[D]^d / [A]^a[B]^b (순수 고체/액체 제외, 일정한 온도에서 불변)',
      '• 반응 진행 방향 예측: Q < K 이면 정반응 우세 진행, Q > K 이면 역반응 우세 진행, Q = K 이면 평형 상태',
      '• 르샤틀리에 원리: 조건 변화(농도 증가→감소방향, 압력 증가→기체분자수 감소방향, 온도 상승→흡열반응방향)를 완화하는 쪽으로 이동'
    ]
  },
  {
    id: 'tb-4',
    chapterNum: 4,
    title: 'IV. 역동적인 화학 반응',
    subtopics: [
      '01. 몰농도 (몰농도 M = mol/L, 용질 양 n = M×V, 부피 플라스크 0.1 M 표준 용액 제조 및 희석 M₁V₁=M₂V₂)',
      '02. 물의 자동 이온화와 pH (물 이온화 상수 Kw=1.0×10⁻¹⁴, pH=-log[H₃O⁺], pOH, 액성 판별)',
      '03. 중화 반응과 중화 적정 (알짜 이온 반응식 H⁺+OH⁻→H₂O, 강산-강염기 양적 관계 n₁M₁V₁=n₂M₂V₂, 뷰렛 적정 실험)'
    ],
    pageRange: 'p.130 ~ p.165',
    fileSize: '27.3 MB',
    previewUrl: 'https://images.unsplash.com/photo-1507668077129-56e32842fceb?w=600&auto=format&fit=crop&q=80',
    summaryHighlights: [
      '• 2022 개정 핵심: 산화환원은 진로선택으로 분리되고, 몰농도 제조 + 물의 자동 이온화(pH) + 강산-강염기 중화 적정이 4단원으로 일원화',
      '• 표준 용액 제조 4단계: 비커에 용질 용해 → 500 mL 부피 플라스크에 깔때기로 넣고 씻기병 헹굼 → 표시선까지 채움 → 마개 닫고 혼합',
      '• 물의 이온화 상수: 25℃에서 Kw = [H₃O⁺][OH⁻] = 1.0×10⁻¹⁴, pH + pOH = 14.00',
      '• 중화 반응 양적 관계: n₁M₁V₁ = n₂M₂V₂ (산이 내놓는 H⁺ 몰수 = 염기가 내놓는 OH⁻ 몰수)',
      '• 중화 적정: 뷰렛(표준 용액)과 삼각 플라스크(미지 산 + 페놀프탈레인)를 이용해 붉은색이 사라지지 않는 종말점을 찾아 농도 결정'
    ]
  }
];

export interface CurriculumStandard {
  code: string;
  chapterNum: number;
  chapterName: string;
  topic: string;
  description: string;
  keywords: string[];
}

export const CURRICULUM_STANDARDS: CurriculumStandard[] = [
  {
    code: '[12화학01-01]',
    chapterNum: 1,
    chapterName: '1단원. 화학의 언어',
    topic: '화학의 유용성 & 신소재',
    description: '인류 문명과 현대 과학·기술·사회(반도체, 배터리, 의약품, 신소재) 발전에 기여한 화학의 유용성을 이해한다.',
    keywords: ['유용성', '반도체', '배터리', '의약품', '신소재', '문명', '생활']
  },
  {
    code: '[12화학01-02]',
    chapterNum: 1,
    chapterName: '1단원. 화학의 언어',
    topic: '물질의 양과 몰(mol) & 기체 부피',
    description: '아보가드로수(NA)와 몰(mol), 원자량·분자량·몰질량(g/mol) 및 기체 1몰의 부피(0℃ 1기압 22.4L) 관계를 정량적으로 계산한다.',
    keywords: ['몰', '아보가드로', '원자량', '분자량', '몰질량', '22.4', '부피', '입자수', '질량']
  },
  {
    code: '[12화학01-03]',
    chapterNum: 1,
    chapterName: '1단원. 화학의 언어',
    topic: '화학 반응식과 양적 관계(ICE)',
    description: '화학 반응식의 계수비, 몰수비, 기체 부피비, 질량 보존을 이용한 양적 관계(한계 반응물, ICE 반응표)를 계산한다.',
    keywords: ['양적관계', '화학반응식', '계수비', '한계반응물', 'ICE', '질량보존', '탄산칼슘', '합성']
  },
  {
    code: '[12화학02-01]',
    chapterNum: 2,
    chapterName: '2단원. 물질의 구조와 성질',
    topic: '화학 결합과 전자의 이동',
    description: '물의 전기 분해 실험을 통해 화학 결합에 전자가 관여함을 설명한다.',
    keywords: ['전기분해', '화학결합', '전자', '수소기체', '산소기체']
  },
  {
    code: '[12화학02-02]',
    chapterNum: 2,
    chapterName: '2단원. 물질의 구조와 성질',
    topic: '전기음성도와 결합의 극성',
    description: '전기음성도의 주기성을 이해하고, 쌍극자 모멘트와 극성/무극성 결합을 설명한다.',
    keywords: ['전기음성도', '쌍극자', '쌍극자모멘트', '극성결합', '무극성']
  },
  {
    code: '[12화학02-03]',
    chapterNum: 2,
    chapterName: '2단원. 물질의 구조와 성질',
    topic: '루이스 전자점식 & VSEPR 3D 분자 구조',
    description: '루이스 전자점식과 전자쌍 반발 이론(VSEPR)을 적용하여 분자의 3D 입체 구조와 결합각을 예측한다.',
    keywords: ['VSEPR', '전자쌍', '전자쌍반발', '루이스', '결합각', '3D분자', '사면체', '평면', '굽은형']
  },
  {
    code: '[12화학02-04]',
    chapterNum: 2,
    chapterName: '2단원. 물질의 구조와 성질',
    topic: '분자의 극성과 물질의 성질',
    description: '분자의 입체 구조로부터 극성 여부를 판별하고 용해성 등 물질의 물리적 성질을 추론한다.',
    keywords: ['극성분자', '무극성분자', '용해성', '물질성질', '대전체']
  },
  {
    code: '[12화학03-01]',
    chapterNum: 3,
    chapterName: '3단원. 화학 평형',
    topic: '가역 반응과 동적 평형',
    description: '가역 반응에서 정반응 속도와 역반응 속도가 같아지는 동적 평형 상태를 이해한다.',
    keywords: ['가역반응', '동적평형', '평형상태', '정반응', '역반응']
  },
  {
    code: '[12화학03-02]',
    chapterNum: 3,
    chapterName: '3단원. 화학 평형',
    topic: '평형 상수(K)와 반응 지수(Q)',
    description: '평형 상수 K의 의미를 이해하고 반응 지수 Q와의 비교를 통해 반응의 자발적 진행 방향을 예측한다.',
    keywords: ['평형상수', '반응지수', 'K', 'Q', '진행방향', '평형식']
  },
  {
    code: '[12화학03-03]',
    chapterNum: 3,
    chapterName: '3단원. 화학 평형',
    topic: '르샤틀리에 원리와 평형 이동',
    description: '르샤틀리에 원리를 적용하여 농도, 압력, 온도 변화에 따른 화학 평형 이동 방향을 설명한다.',
    keywords: ['르샤틀리에', '평형이동', '압력변화', '온도변화', '농도변화', '하버보슈', 'NO2', 'N2O4']
  },
  {
    code: '[12화학04-01]',
    chapterNum: 4,
    chapterName: '4단원. 역동적인 화학 반응',
    topic: '몰농도(M) & 표준 용액 제조',
    description: '몰농도의 정의(M = mol/L)를 이해하고 부피 플라스크를 사용하여 원하는 농도의 표준 용액을 제조한다.',
    keywords: ['몰농도', '표준용액', '부피플라스크', '희석', '용액농도']
  },
  {
    code: '[12화학04-02]',
    chapterNum: 4,
    chapterName: '4단원. 역동적인 화학 반응',
    topic: '물의 자동 이온화 & pH',
    description: '물의 자동 이온화 상수(Kw = 1.0×10⁻¹⁴)와 수소 이온 농도 지수(pH)를 정량적으로 계산한다.',
    keywords: ['자동이온화', 'pH', 'pOH', 'Kw', '수소이온', '산염기']
  },
  {
    code: '[12화학04-03]',
    chapterNum: 4,
    chapterName: '4단원. 역동적인 화학 반응',
    topic: '중화 반응의 양적 관계 & 중화 적정',
    description: '중화 반응의 양적 관계(n₁M₁V₁ = n₂M₂V₂)를 이해하고, 뷰렛과 지시약을 이용한 중화 적정 실험으로 농도를 결정한다.',
    keywords: ['중화반응', '중화적정', '적정', '뷰렛', '지시약', '페놀프탈레인', '당량점', '아세트산']
  }
];

export function detectChapterAndStandards(inputText: string): {
  suggestedChapterNum: number;
  suggestedChapterName: string;
  suggestedStandards: CurriculumStandard[];
} {
  const lower = inputText.toLowerCase();
  const scores = [0, 0, 0, 0, 0]; // index 1 to 4
  const matchedStandards: CurriculumStandard[] = [];

  for (const std of CURRICULUM_STANDARDS) {
    let matchedCount = 0;
    for (const kw of std.keywords) {
      if (lower.includes(kw.toLowerCase())) {
        matchedCount++;
        scores[std.chapterNum] += 2;
      }
    }
    if (matchedCount > 0) {
      matchedStandards.push(std);
    }
  }

  // Find max chapter
  let bestChapter = 1;
  let maxScore = scores[1];
  for (let c = 2; c <= 4; c++) {
    if (scores[c] > maxScore) {
      maxScore = scores[c];
      bestChapter = c;
    }
  }

  const chapterNames: Record<number, string> = {
    1: '1단원. 화학의 언어',
    2: '2단원. 물질의 구조와 성질',
    3: '3단원. 화학 평형',
    4: '4단원. 역동적인 화학 반응'
  };

  const filteredStandards = matchedStandards.length > 0 
    ? matchedStandards.filter(s => s.chapterNum === bestChapter)
    : CURRICULUM_STANDARDS.filter(s => s.chapterNum === bestChapter);

  return {
    suggestedChapterNum: bestChapter,
    suggestedChapterName: chapterNames[bestChapter],
    suggestedStandards: filteredStandards.length > 0 ? filteredStandards : [CURRICULUM_STANDARDS[0]]
  };
}

export const SIMULATIONS: SimulationInfo[] = [
  {
    id: 'mole',
    chapterNum: 1,
    title: '⚖️ 1단원. 물질의 양과 몰 & 양적 관계',
    subtitle: '아보가드로수, 기체 22.4L 부피, 한계 반응물 ICE 표 및 화학 반응식 완결',
    badge: '1단원 핵심',
    chapter: '1단원. 화학의 언어',
    description: '수소와 산소의 기체 합성 반응(2H₂ + O₂ → 2H₂O) 및 탄산칼슘-염산 반응에서 한계 반응물과 생성물 질량·부피를 실시간 입자 시뮬레이션으로 확인하고 반응 전-반응-반응 후(ICE 표)를 자동 계산합니다.',
    features: ['2H₂ + O₂ → 2H₂O 실시간 입자 충돌 캔버스', '반응 전-반응-반응 후(ICE 표) 자동 수지 계산', '한계 반응물(Limiting Reagent) 판별기', '탄산칼슘(CaCO3) + 묽은 염산 질량 차이 측정 모델'],
    difficulty: '표준',
    type: 'builtin',
    achievementStandard: '[12화학01-02] 아보가드로수와 몰, [12화학01-03] 화학 반응식 양적 관계',
    standards: ['[12화학01-02]', '[12화학01-03]']
  },
  {
    id: 'custom-netlify-sim',
    chapterNum: 1,
    title: '🚀 [1단원 배포작] Netlify 인터랙티브 화학 시뮬레이터',
    subtitle: '장광익 선생님이 직접 제작하여 Netlify에 배포 완료한 1단원 실시간 웹 실험실',
    badge: '1단원 교사 배포작',
    chapter: '1단원. 화학의 언어',
    description: '원자량, 아보가드로수, 몰(mol), 기체 1몰 부피(22.4L), 화학 반응식의 계수비와 한계 반응물 양적 관계를 실시간으로 조작하고 검증할 수 있는 인터랙티브 웹 시뮬레이터입니다.',
    features: ['1단원 몰 & 양적 관계 성취기준 연동', 'Netlify 실시간 배포 호스팅 연동', 'PC/태블릿/모바일 반응형 뷰포트 지원', '교과 탐구 보고서 연계'],
    difficulty: '표준',
    type: 'custom_web',
    url: 'https://majestic-yeot-22c55a.netlify.app/',
    author: '화학교사 장광익',
    createdAt: '2026.08.15',
    achievementStandard: '[12화학01-02] 아보가드로수와 몰, [12화학01-03] 양적 관계',
    standards: ['[12화학01-02]', '[12화학01-03]']
  },
  {
    id: 'vsepr',
    chapterNum: 2,
    title: '🌟 2단원. 분자 3D 구조 & VSEPR 전자쌍 반발',
    subtitle: '물의 전기 분해, 루이스 전자점식부터 3D 분자 기하학 및 결합각 실시간 시뮬레이션',
    badge: '2단원 핵심',
    chapter: '2단원. 물질의 구조와 성질',
    description: '공유 전자쌍과 비공유 전자쌍의 개수를 변경하고 분자를 360° 회전하며 결합각 변화(BeF₂ 180°, BF₃ 120°, CH₄ 109.5°, NH₃ 107°, H₂O 104.5°)와 쌍극자 모멘트 극성 벡터를 직관적으로 체험합니다.',
    features: ['대표 분자(CH4, NH3, H2O, CO2, BF3, BeF2) 원클릭 프리셋', '비공유 전자쌍 반발 구름 가시화', '분자 극성 벡터(쌍극자 모멘트) 합성 방향 표시', '물의 전기 분해 (-)극 H2, (+)극 O2 2:1 부피비 렌더러'],
    difficulty: '표준',
    type: 'builtin',
    achievementStandard: '[12화학02-01] 전기 분해, [12화학02-03] VSEPR 분자 구조',
    standards: ['[12화학02-01]', '[12화학02-03]']
  },
  {
    id: 'equilibrium',
    chapterNum: 3,
    title: '⚗️ 3단원. 화학 평형 & 르샤틀리에 원리',
    subtitle: '동적 평형, 평형 상수(K) vs 반응 지수(Q) 및 온도·압력·농도 조작 평형 이동',
    badge: '3단원 핵심',
    chapter: '3단원. 화학 평형',
    description: '적갈색 NO₂ ⇌ 무색 N₂O₄ 및 암모니아 합성(N₂ + 3H₂ ⇌ 2NH₃)에서 반응 용기 온도, 주사기 압력, 물질 농도 투입에 따른 동적 평형 이동과 르샤틀리에 원리를 입자 애니메이션으로 확인합니다.',
    features: ['NO₂ ⇌ N₂O₄ 주사기 압축/팽창 색 변화 시뮬레이션', '온도(발열/흡열) 및 피스톤 부피 압축 슬라이더', '반응 지수 Q 와 평형 상수 K의 실시간 비교 막대', '하버-보슈법 암모니아 수득률 최적화 분석기'],
    difficulty: '심화',
    type: 'builtin',
    achievementStandard: '[12화학03-01] 동적 평형, [12화학03-03] 르샤틀리에 원리',
    standards: ['[12화학03-01]', '[12화학03-03]']
  },
  {
    id: 'titration',
    chapterNum: 4,
    title: '🧪 4단원. 몰농도 표준용액 & 산-염기 중화 적정',
    subtitle: '부피 플라스크 0.1 M 표준용액 제조 4단계 & 뷰렛 방울 적하 실시간 pH 중화점',
    badge: '4단원 핵심',
    chapter: '4단원. 역동적인 화학 반응',
    description: '부피 플라스크를 이용한 0.1 M 포도당/NaOH 표준 용액 제조 실습과 뷰렛 적정 실험(n₁M₁V₁ = n₂M₂V₂)을 가상으로 진행하며 페놀프탈레인 지시약 색 변화와 식초 속 아세트산 함량을 정밀 계산합니다.',
    features: ['부피 플라스크 표준용액 제조 4단계 가상 실험', '물의 자동 이온화(Kw) 및 pH = -log[H₃O⁺] 실시간 연산', '뷰렛 밸브 속도 조절(방울 단위/연속 적하)', '중화점(당량점) 자동 검출 및 식초 속 아세트산 함량 분석'],
    difficulty: '심화',
    type: 'builtin',
    achievementStandard: '[12화학04-01] 몰농도, [12화학04-03] 중화 적정',
    standards: ['[12화학04-01]', '[12화학04-03]']
  }
];

export const WORKSHEETS: WorksheetItem[] = [
  {
    id: 'ws-1',
    chapterNum: 1,
    chapterTitle: '1단원. 화학의 첫걸음',
    title: '[1단원 활동지] 물질의 양과 몰 완벽 정복 트레이닝',
    description: '아보가드로수, 몰질량, 기체의 몰 부피(22.4L) 비례식 훈련 및 실전 10문항 수록',
    difficulty: '기본',
    pages: 4,
    fileType: 'PDF',
    downloadCount: 342,
    keyFormulas: ['n = w / M', 'n = N / N_A', 'n = V / 22.4 (0℃, 1기압)']
  },
  {
    id: 'ws-2',
    chapterNum: 1,
    chapterTitle: '1단원. 화학의 첫걸음',
    title: '[1단원 심화] 화학 반응식의 양적 관계 & 몰 농도 킬러 훈련',
    description: '표준 용액 만들기 단계별 서술형 및 표/그래프 기반 한계 반응물 해석 워크시트',
    difficulty: '심화(수능)',
    pages: 6,
    fileType: 'PDF',
    downloadCount: 489,
    keyFormulas: ['M = n / V(L)', 'M × V = M\' × V\' (희석 공식)', '반응 전-반응-반응 후(ICE 표)']
  },
  {
    id: 'ws-3',
    chapterNum: 2,
    chapterTitle: '2단원. 원자의 세계',
    title: '[2단원 활동지] 오비탈과 바닥상태 전자 배치 마스터',
    description: '주양자수(n), 방위양자수(l), 자기양자수(ml), 스핀양자수(ms) 및 원자번호 1~20번 전자배치 표',
    difficulty: '기본',
    pages: 3,
    fileType: 'HWP',
    downloadCount: 290,
    keyFormulas: ['E_n = -1312 / n² kJ/mol', 's 오비탈 1개, p 오비탈 3개', '쌓음 원리, 파울리 배타, 훈트 규칙']
  },
  {
    id: 'ws-4',
    chapterNum: 2,
    chapterTitle: '2단원. 원자의 세계',
    title: '[2단원 핵심] 원소의 주기적 성질(이온화 에너지 & 반지름) 비교',
    description: '등전자 이온 반지름, 순차적 이온화 에너지 급증 구간으로 족 번호 찾아내기 실전 훈련',
    difficulty: '실력',
    pages: 5,
    fileType: 'PDF',
    downloadCount: 412,
    keyFormulas: ['Z_eff = Z - S (가려막기 효과)', 'E₂ >> E₁ → 1족 원소', 'E₃ >> E₂ → 2족 원소']
  },
  {
    id: 'ws-5',
    chapterNum: 3,
    chapterTitle: '3단원. 화학 결합과 분자의 세계',
    title: '[3단원 활동지] 루이스 전자점식과 분자 구조/극성 판정',
    description: '옥텟 규칙 만족 여부, 공유/비공유 전자쌍 수 계산표 및 극성/무극성 분자 분류표',
    difficulty: '실력',
    pages: 4,
    fileType: 'PDF',
    downloadCount: 520,
    keyFormulas: ['공유 전자쌍 = (필요 전자 총합 - 가전자 총합) / 2', '쌍극자 모멘트 μ = q × r']
  },
  {
    id: 'ws-6',
    chapterNum: 4,
    chapterTitle: '4단원. 역동적인 화학 반응',
    title: '[4단원 필수] 중화 적정 실험 설계서 및 pH 곡선 해석지',
    description: '식초 속 아세트산 함량 분석 실험 프로토콜, 뷰렛 눈금 읽는 법 및 오차 분석 가이드',
    difficulty: '심화(수능)',
    pages: 6,
    fileType: 'PDF',
    downloadCount: 630,
    keyFormulas: ['n M V = n\' M\' V\'', 'pH = -log[H⁺]', 'Kw = [H⁺][OH⁻] = 10⁻¹⁴']
  }
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 'q-1',
    chapterNum: 3,
    chapterTitle: '3단원. 화학 결합과 분자의 세계',
    questionNumber: 1,
    category: '내신빈출',
    questionText: '다음 중 중심 원자의 공유 전자쌍 수와 비공유 전자쌍 수의 비(공유 전자쌍 수 / 비공유 전자쌍 수)가 가장 큰 분자는?',
    subContext: '단, 모든 원자는 옥텟 규칙을 만족하며 H, C, N, O, F 화합물만을 고려한다.',
    options: [
      'H₂O (물)',
      'NH₃ (암모니아)',
      'CH₄ (메테인)',
      'CO₂ (이산화 탄소)'
    ],
    correctAnswer: 2, // CH4 (공유 4, 비공유 0 -> 무한대)
    explanation: '• H₂O: 중심 산소(O)에 공유 2쌍, 비공유 2쌍 → 비 = 2/2 = 1\n• NH₃: 중심 질소(N)에 공유 3쌍, 비공유 1쌍 → 비 = 3/1 = 3\n• CH₄: 중심 탄소(C)에 공유 4쌍, 비공유 0쌍 → 중심 원자의 비공유가 0이므로 비가 가장 큼(무한대)\n• CO₂: 중심 탄소(C)에 공유 4쌍(이중결합 2개), 비공유 0쌍이지만 산소에 비공유가 존재함. 중심 원자 기준으로는 CH₄와 CO₂ 모두 중심 비공유 0쌍이나, CH₄는 분자 전체에 비공유가 0쌍입니다.',
    keyConcept: '루이스 전자점식 & 전자쌍 계산',
    hint: '각 분자의 중심 원자에 비공유 전자쌍이 몇 개 존재하는지 그려보세요.',
    googleFormUrl: 'https://forms.gle/sampleChemistryForm2026'
  },
  {
    id: 'q-2',
    chapterNum: 3,
    chapterTitle: '3단원. 화학 결합과 분자의 세계',
    questionNumber: 2,
    category: '수능기출',
    questionText: '전자쌍 반발 이론(VSEPR)에 따른 세 분자(CH₄, NH₃, H₂O)의 결합각 크기를 올바르게 비교한 것은?',
    options: [
      'CH₄ > NH₃ > H₂O',
      'H₂O > NH₃ > CH₄',
      'CH₄ = NH₃ = H₂O',
      'NH₃ > CH₄ > H₂O'
    ],
    correctAnswer: 0,
    explanation: '중심 원자의 전자쌍 반발력 크기는 [비공유-비공유 > 비공유-공유 > 공유-공유] 순입니다.\n• CH₄: 비공유 0쌍, 정사면체 결합각 = 109.5°\n• NH₃: 비공유 1쌍의 큰 반발력으로 공유 전자쌍을 밀어 삼각뿔 결합각 = 약 107°\n• H₂O: 비공유 2쌍의 매우 큰 반발력으로 굽은형 결합각 = 약 104.5°\n따라서 결합각 크기는 CH₄(109.5°) > NH₃(107°) > H₂O(104.5°) 입니다.',
    keyConcept: '전자쌍 반발 이론(VSEPR) & 결합각',
    hint: '비공유 전자쌍 수가 많을수록 결합 전자쌍들을 강하게 밀어내어 결합각이 좁아집니다.',
    googleFormUrl: 'https://forms.gle/sampleChemistryForm2026'
  },
  {
    id: 'q-3',
    chapterNum: 4,
    chapterTitle: '4단원. 역동적인 화학 반응',
    questionNumber: 3,
    category: '내신빈출',
    questionText: '0.1 M 염산(HCl) 20 mL를 완전히 중화시키는 데 필요한 0.05 M 수산화 나트륨(NaOH) 수용액의 부피는?',
    subContext: '단, 온도는 25℃로 일정하며 두 용액의 가수 n은 모두 1이다.',
    options: [
      '10 mL',
      '20 mL',
      '40 mL',
      '50 mL'
    ],
    correctAnswer: 2, // 40 mL
    explanation: '중화 반응의 양적 관계 공식: n₁ × M₁ × V₁ = n₂ × M₂ × V₂\n• 산(HCl): n₁ = 1, M₁ = 0.1 M, V₁ = 20 mL\n• 염기(NaOH): n₂ = 1, M₂ = 0.05 M, V₂ = ?\n1 × 0.1 × 20 = 1 × 0.05 × V₂\n2.0 = 0.05 × V₂  ===>  V₂ = 2.0 / 0.05 = 40 mL\n따라서 필요한 NaOH 수용액의 부피는 40 mL 입니다.',
    keyConcept: '중화 반응의 양적 관계 (nV = n\'V\')',
    hint: '산이 내놓는 H⁺의 몰수와 염기가 내놓는 OH⁻의 몰수가 같아야 완전히 중화됩니다.',
    googleFormUrl: 'https://forms.gle/sampleChemistryForm2026'
  },
  {
    id: 'q-4',
    chapterNum: 1,
    chapterTitle: '1단원. 화학의 첫걸음',
    questionNumber: 4,
    category: '킬러정복',
    questionText: '0℃, 1기압에서 메테인(CH₄) 기체 11.2 L에 들어 있는 전체 수소(H) 원자의 몰수는?',
    subContext: '단, 기체 1몰의 부피는 0℃, 1기압에서 22.4 L 이다.',
    options: [
      '0.5 mol',
      '1.0 mol',
      '2.0 mol',
      '4.0 mol'
    ],
    correctAnswer: 2, // 2.0 mol
    explanation: '1) CH₄ 기체의 몰수 = 부피 / 22.4 L = 11.2 L / 22.4 L = 0.5 mol\n2) CH₄ 분자 1개 속에는 H 원자가 4개 포함되어 있습니다.\n3) 따라서 전체 H 원자의 몰수 = CH₄ 몰수 × 4 = 0.5 mol × 4 = 2.0 mol 입니다.',
    keyConcept: '기체의 몰 부피 & 분자 내 원자 수 계산',
    hint: 'CH4 분자 1몰당 수소 원자가 몇 몰 들어있는지 주의하세요.',
    googleFormUrl: 'https://forms.gle/sampleChemistryForm2026'
  },
  {
    id: 'q-5',
    chapterNum: 4,
    chapterTitle: '4단원. 역동적인 화학 반응',
    questionNumber: 5,
    category: '수능기출',
    questionText: '아연(Zn) 판을 푸른색 황산 구리(II)(CuSO₄) 수용액에 넣었을 때 일어나는 변화로 옳은 설명만을 <보기>에서 모두 고른 것은?',
    subContext: '<보기>\nㄱ. 아연(Zn)은 전자를 잃고 산화된다.\nㄴ. 수용액 속 전체 양이온 수는 감소한다.\nㄷ. 푸른색 수용액의 색깔은 점점 옅어진다.',
    options: [
      'ㄱ',
      'ㄱ, ㄷ',
      'ㄴ, ㄷ',
      'ㄱ, ㄴ, ㄷ'
    ],
    correctAnswer: 1, // ㄱ, ㄷ
    explanation: '반응식: Zn(s) + Cu²⁺(aq) → Zn²⁺(aq) + Cu(s)\n• ㄱ(참): Zn → Zn²⁺ + 2e⁻ (전자를 잃고 산화됨)\n• ㄴ(거짓): Cu²⁺ 1개가 환원되어 석출될 때 Zn²⁺ 1개가 녹아 나오므로 수용액 속 전체 양이온 수는 변함없이 일정합니다.\n• ㄷ(참): 푸른색을 띠는 Cu²⁺ 이온의 농도가 감소하므로 수용액의 푸른색은 점점 옅어집니다.\n따라서 옳은 것은 ㄱ, ㄷ 입니다.',
    keyConcept: '금속의 이온화 경향 & 산화-환원 반응',
    hint: '아연과 구리의 이온 전하(Zn²⁺, Cu²⁺)가 같을 때 양이온 수 보존을 확인하세요.',
    googleFormUrl: 'https://forms.gle/sampleChemistryForm2026'
  }
];

export const FEATURED_GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: '3D 분자 구조 모델링과 비공유 전자쌍 정밀 반발각 탐구',
    author: '김하은',
    studentId: '20408',
    gradeClass: '2학년 4반',
    chapter: '3단원. 화학 결합과 분자의 세계',
    category: '3D분자모형',
    summary: 'VSEPR 이론에 기반하여 H₂O(104.5°), NH₃(107°), CH₄(109.5°)의 비공유 전자쌍 궤도 크기를 3D 모델링으로 구현하고 분자 표면 정전기 전하 분포를 정량 분석함.',
    keyFindings: [
      '비공유 전자쌍이 원자핵에만 속해 있어 공유 전자쌍보다 약 1.4배 넓은 입체각을 차지함을 확인',
      '중심 원자의 전기 음성도가 커질수록 결합 전자쌍을 더 강하게 당겨 결합각이 커지는 경향성 증명',
      '물 분자의 수소 결합 네트워크 형성에 기하학적 굽은형 구조가 미치는 결정적 영향 고찰'
    ],
    fullReportText: '본 탐구는 교과서 속 평면 구조식의 한계를 극복하고자 3D 시뮬레이션 데이터를 바탕으로 분자 표면의 정전기적 퍼텐셜 맵(ESP map)을 렌더링하고, 전자쌍 반발각의 비대칭성을 정밀 측정하였습니다...',
    likes: 24,
    likedUsers: ['teacher-1', 'student-2'],
    badge: '🏆 1학기 최우수 탐구상',
    accentColor: 'from-blue-600 to-indigo-600',
    date: '2026.04.02'
  },
  {
    id: 'gal-2',
    title: '스마트폰 조도 센서와 아두이노를 활용한 정밀 중화 적정 곡선 제작',
    author: '이민준, 박서윤',
    studentId: '20215',
    gradeClass: '2학년 2반',
    chapter: '4단원. 역동적인 화학 반응',
    category: '창의실험',
    summary: '페놀프탈레인 변색 순간의 투과광 변화를 스마트폰 센서로 실시간 측정하여 오차 ±0.1 mL 이내의 정밀 중화 적정 S자 커브 곡선을 성공적으로 도출함.',
    keyFindings: [
      '육안 관찰 시 발생하는 0.3~0.5 mL의 종말점 판정 오차를 센서 자동 감지로 0.05 mL까지 감소',
      '강산-강염기(HCl-NaOH)와 약산-강염기(CH₃COOH-NaOH)의 완충 구간 기울기 차이 실측 데이터 확보',
      '생활 속 식초의 아세트산 함량(6.12%)을 오차율 1.8% 이내로 산출 완료'
    ],
    fullReportText: '실험실 뷰렛의 한 방울 부피(약 0.05 mL)를 정밀 제어하기 위해 연동 펌프와 조도 센서를 결합한 간이 자동 적정기를 제작하고, 적정 곡선의 변곡점을 미분하여 정확한 당량점을 산출하였습니다...',
    likes: 19,
    likedUsers: ['student-5'],
    badge: '💡 창의 융합 우수상',
    accentColor: 'from-emerald-600 to-teal-600',
    date: '2026.03.28'
  },
  {
    id: 'gal-3',
    title: '주기율표 원소들의 순차적 이온화 에너지 3D 인포그래픽',
    author: '정우진',
    studentId: '20722',
    gradeClass: '2학년 7반',
    chapter: '2단원. 원자의 세계',
    category: '인포그래픽',
    summary: '1~20번 원소의 E₁부터 E₄까지의 순차적 이온화 에너지를 계단형 3D 차트로 시각화하여 원자가 전자 껍질 변화 시의 에너지 급증 현상을 직관적으로 설명.',
    keyFindings: [
      '2족(Mg)의 E₃/E₂ 비가 약 5.4배로 급증하여 원자가 전자수가 2개임을 한눈에 식별 가능',
      '유효 핵전하 증가에 따른 같은 주기 내 이온화 에너지 증가 추세 및 2-13족, 15-16족 역전 현상 명확화',
      '전국 화학 올림피아드 기출 킬러 문항에 적용 가능한 빠른 원소 판별 알고리즘 제시'
    ],
    likes: 15,
    likedUsers: [],
    badge: '🎨 비주얼 사이언스상',
    accentColor: 'from-purple-600 to-pink-600',
    date: '2026.03.20'
  }
];

export const CHEMISTRY_FORMULAS: ChemistryFormula[] = [
  {
    name: '물질의 양 (몰수)',
    formula: 'n = w / M = N / N_A = V / 22.4',
    description: '질량(w), 몰질량(M), 입자수(N), 아보가드로수(N_A), 0℃ 1기압 기체부피(V)',
    unit: 'mol'
  },
  {
    name: '몰 농도 (Molarity)',
    formula: 'M = n / V_sol(L)',
    description: '용질의 물질량(mol)을 용액의 전체 부피(L)로 나눈 값',
    unit: 'M (mol/L)'
  },
  {
    name: '중화 반응 양적 관계',
    formula: 'n₁ · M₁ · V₁ = n₂ · M₂ · V₂',
    description: '산이 내놓은 H⁺의 몰수 = 염기가 내놓은 OH⁻의 몰수 (완전 중화)',
    unit: '-'
  },
  {
    name: '물의 이온화 상수',
    formula: 'Kw = [H₃O⁺][OH⁻] = 1.0 × 10⁻¹⁴ (25℃)',
    description: '순수한 물과 수용액에서 수소 이온과 수산화 이온 농도의 곱은 일정',
    unit: 'M²'
  },
  {
    name: '수소 이온 농도 지수 (pH)',
    formula: 'pH = -log₁₀[H⁺],  pH + pOH = 14',
    description: '용액의 산성도 및 염기성도를 나타내는 지수',
    unit: '-'
  },
  {
    name: '이상 기체 상태 방정식',
    formula: 'P · V = n · R · T',
    description: '압력(P), 부피(V), 몰수(n), 기체상수(R=0.082 atm·L/mol·K), 절대온도(T)',
    unit: 'atm, L, K'
  }
];

export const PAST_EXAM_ITEMS: PastExamItem[] = [
  {
    id: 'past-1',
    year: '2026학년도 수능 대비',
    title: '3단원 화학 결합 & 4단원 역동적인 화학 반응 평가원 핵심 기출 30제',
    chapter: '3·4단원 전범위',
    questionCount: 30,
    difficulty: '실전',
    fileType: 'PDF',
    fileSize: '6.4 MB',
    description: '평가원 6월/9월 모의평가 및 수능 기출 중 2학기 진도(VSEPR, 동적평형, 중화적정, 산화환원) 핵심 4점 문항 선별집',
    keyConcepts: ['VSEPR 분자구조', '중화적정 양적관계', '산화수법 계수 맞추기', '동적 평형 상태']
  },
  {
    id: 'past-2',
    year: '2026학년도 6월 모평',
    title: '2026학년도 6월 평가원 모의평가 화학 I 전문항 기출 및 심층 해설지',
    chapter: '1~3단원',
    questionCount: 20,
    difficulty: '실전',
    fileType: 'PDF',
    fileSize: '4.8 MB',
    description: '가장 최근 출제된 6월 모의평가 원본 시험지 및 장광익 쌤 손글씨 풀이 가이드',
    keyConcepts: ['몰 농도 신유형', '오비탈 홀전자수', '전기음성도 차이와 결합']
  },
  {
    id: 'past-3',
    year: '2025학년도 수능',
    title: '2025학년도 대학수학능력시험 화학 I 킬러 문항(18, 19, 20번) 완벽 해체집',
    chapter: '4단원 중화반응 & 1단원 양적관계',
    questionCount: 15,
    difficulty: '킬러정복',
    fileType: 'PDF',
    fileSize: '3.9 MB',
    description: '수능 1등급을 가르는 중화 적정 혼합 용액 이온수 계산 및 화학 반응 양적 관계 초격차 공략집',
    keyConcepts: ['혼합 용액 단위 부피당 이온수', '한계 반응물 추론', '음이온 몰농도 합']
  },
  {
    id: 'past-4',
    year: '2025학년도 9월 모평',
    title: '2학기 중간고사 대비 평가원/교육청 3개년 3단원(분자의 구조와 극성) 모음',
    chapter: '3단원. 화학 결합과 분자의 세계',
    questionCount: 25,
    difficulty: '기본',
    fileType: 'HWP',
    fileSize: '5.2 MB',
    description: '내신 시험에 단골 출제되는 3단원 VSEPR 입체수 및 결합각, 쌍극자 모멘트 기출 족보',
    keyConcepts: ['입체수와 결합각', '다원자 분자의 루이스 전자점식', '극성/무극성 분자']
  },
  {
    id: 'past-5',
    year: '선생님 자체 제작',
    title: '🎯 장광익 쌤의 2학기 1등급 완성 화학I 핵심 시크릿 파이널 워크북',
    chapter: '2학기 전범위',
    questionCount: 40,
    difficulty: '실전',
    fileType: 'PDF',
    fileSize: '8.1 MB',
    description: '개념 빈칸 채우기, 오개념 OX 100제, 고난도 수능 연계 변형 문항 수록집',
    keyConcepts: ['개념 완성 OX', '수능 변형', '서술형 감점 방지 팁']
  }
];

export const CURRENT_AFFAIRS_ARTICLES: CurrentAffairArticle[] = [
  // 1단원. 화학의 첫걸음
  {
    id: 'news-bio-pla',
    chapterNum: 1,
    chapterName: '1단원. 화학의 첫걸음',
    category: '친환경/탄소중립',
    title: '친환경 바이오 플라스틱(PLA, PHA)의 생분해 화학과 탄소 순환 메커니즘',
    summary: '옥수수 등 식물성 바이오매스에서 유래한 젖산(Lactic Acid)을 축합 중합하여 만든 PLA는 미생물 효소에 의해 물과 이산화탄소로 100% 생분해되는 탄소 순환 고분자입니다.',
    detailedContent: `석유계 플라스틱의 대안으로 떠오른 PLA(Poly Lactic Acid)와 PHA(Poly Hydroxy Alkanoate)는 탄소 중립형 친환경 고분자입니다.

[화학적 메커니즘과 고분자 합성]
1. 젖산(Lactic Acid, C₃H₆O₃) 생성: 옥수수 전분의 글루코스를 혐기성 발효시켜 카복실기(-COOH)와 하이드록시기(-OH)를 모두 가진 젖산을 얻습니다.
2. 에스터화 축합 중합: 분자 간 탈수 축합 반응을 통해 에스터 결합(-COO-) 사슬을 형성합니다.
3. 생분해 과정: 퇴비화 조건(58℃ 이상)에서 수용액 속 가수분해와 미생물 에스테라아제 효소에 의해 (C₃H₄O₂)n + n H₂O → n C₃H₆O₃ → CO₂ + H₂O로 완전 분해됩니다.`,
    curriculumLink: '고2 화학 1단원: 인류 문명과 탄소 화합물, 생활 속 유기 화합물(알코올, 카복실산, 에스터)의 구조와 특성',
    explorationTip: '세특 탐구 아이디어: ‘석유계 합성수지(PE/PP)와 생분해성 바이오 플라스틱(PLA)의 화학 결합 차이 및 토양 산도(pH)에 따른 가수분해 속도 비교 실험’',
    date: '2026.08.10',
    tags: ['바이오플라스틱', 'PLA', '탄소화합물', '에스터결합', '탄소순환'],
    source: '한국생명공학연구원 & Green Chemistry',
    likes: 45,
    accentColor: 'from-emerald-500 to-teal-600',
    relatedIssueIds: ['news-petase-enzyme', 'news-ccus-methanol', 'news-pfas-breakdown'],
    academicPapers: [
      {
        title: 'Biodegradable and bio-based polymers: Chemistry, properties and composting fate of PLA and PHA',
        journal: 'Progress in Polymer Science (Elsevier)',
        year: 2025,
        authors: 'A. K. Mohanty, M. Misra, L. T. Drzal',
        doi: '10.1016/j.progpolymsci.2024.101740',
        url: 'https://doi.org/10.1016/j.progpolymsci.2024.101740',
        summary: 'PLA 및 PHA 고분자의 사슬 구조, 입체 규칙성(D/L 이성질체 비)에 따른 결정화도 및 온·습도 환경별 효소 가수분해 속도론 종합 분석.',
        seukTeukPoint: '고2 화학I 1단원 탄소 화합물의 작용기(카복실기, 하이드록시기)와 에스터화 반응을 논문의 입체 이성질체 분해 메커니즘과 연계하여 생기부 세특 작성 권장.'
      },
      {
        title: '친환경 생분해성 PLA 고분자의 합성 및 분해 메커니즘 고찰',
        journal: '한국화학공학회지 (Korean Chem. Eng. Res.)',
        year: 2024,
        authors: '김진수, 이정호 외',
        url: 'https://www.cheric.org/research/tech/periodicals/kcer',
        summary: '국내 폐플라스틱 퇴비화 조건에서 PLA의 분자량 감소 추이와 열적 특성(DSC 분석) 변화를 측정한 실증 연구.',
        seukTeukPoint: '교내 화학 실험실에서 간이 플라스틱 분해 실험 설계 시 온도 및 가수분해 요인 변인 통제 근거 논문으로 인용 가능.'
      }
    ]
  },
  {
    id: 'news-avogadro-kg',
    chapterNum: 1,
    chapterName: '1단원. 화학의 첫걸음',
    category: '신소재/나노',
    title: '아보가드로수(N_A)와 킬로그램(kg) 재정의: 초고순도 단결정 실리콘(²⁸Si) 구와 몰(Mole)의 양자 계측',
    summary: '국제도량형총회(CGPM)에서 질량 기본 단위인 킬로그램을 플랑크 상수(h)와 아보가드로 상수(N_A = 6.02214076×10²³)로 재정의하는 데 결정적 역할을 한 초정밀 실리콘 결정 격자 화학.',
    detailedContent: `130년간 파리 국제도량형국에 보관되던 백금-이리듐 원기가 질량 변동 문제를 겪으면서, 화학자들은 '초순수 규소-28(²⁸Si) 단결정 구'를 만들어 원자 수를 직접 세어 아보가드로수를 불확도 10⁻⁸ 수준으로 측정했습니다.

[화학적 측정 원리]
1. 원심분리를 통한 ²⁸Si 동위원소 99.999% 농축: 원자량 변동 오차 제거
2. X선 결정학(XRD): 면심 입방(FCC) 구조의 단위 격자 부피(V_cell)와 규소 원자간 결합 길이(격자 상수 a = 543.102 pm)를 정밀 측정
3. 원자 개수 계산: N = 8 × (구의 전체 부피 V / V_cell)을 통해 질량 1 kg에 해당하는 몰수와 아보가드로수를 엄밀하게 확정함.`,
    curriculumLink: '고2 화학 1단원: 몰(Mole)과 아보가드로수, 화학식량과 질량의 관계, 2단원: 동위원소와 평균 원자량',
    explorationTip: '세특 탐구 아이디어: ‘단위 격자 내 입자 수와 실리콘 구의 밀도를 이용한 아보가드로수 유도 계산 및 동위원소 순도가 물질량 측정에 미치는 영향 고찰’',
    date: '2026.07.28',
    tags: ['아보가드로수', '몰', '실리콘결정', '동위원소', '단위격자'],
    source: '한국표준과학연구원(KRISS) & Metrologia',
    likes: 39,
    accentColor: 'from-blue-500 to-indigo-600',
    relatedIssueIds: ['news-semiconductor-ion', 'news-alphafold-vsepr'],
    academicPapers: [
      {
        title: 'Counting atoms in a 28Si sphere for the precise determination of the Avogadro constant',
        journal: 'Metrologia (IOP Science)',
        year: 2024,
        authors: 'H. Bettin, K. Fujii, G. Bartl et al.',
        doi: '10.1088/1681-7575/ab881d',
        url: 'https://doi.org/10.1088/1681-7575/ab881d',
        summary: '단결정 28Si 실리콘 구의 레이저 간섭계 표면 형상 측정 및 X선 간섭계를 결합하여 아보가드로 상수 오차를 1.2×10⁻⁸로 극한까지 좁힌 역사적 측정 논문.',
        seukTeukPoint: '화학I 1단원 몰수 공식(n = N/NA = w/M)의 물리화학적 정의 근거를 학습하고, 표준과학 연구원의 질량 표준화 역사와 융합한 심층 탐구 보고서 주제로 활용.'
      }
    ]
  },
  // 2단원. 원자의 세계
  {
    id: 'news-quantum-dots',
    chapterNum: 2,
    chapterName: '2단원. 원자의 세계',
    category: '노벨화학상',
    title: '노벨화학상 ‘양자점(Quantum Dot)’의 원리와 나노 결정의 전자 오비탈 가둠 효과(Quantum Confinement)',
    summary: '나노미터(nm) 크기의 반도체 입자에서 크기만을 조절하여 전자 궤도함수(오비탈)의 에너지 준위를 바꾸고, 자외선 흡수 후 선명한 천연색 빛을 방출하는 양자 화학의 결정체.',
    detailedContent: `양자점은 지름이 수 나노미터(nm)에 불과한 수천 개의 원자로 구성된 반도체 결정(CdSe, InP 등)입니다.

[오비탈 에너지 준위와 전자 전이]
1. 양자 가둠 효과(Quantum Confinement): 입자 크기가 전자의 보어 반경보다 작아지면, 연속적인 에너지 띠가 불연속적인 원자/분자 오비탈 준위로 갈라집니다.
2. 입자 크기와 밴드갭(Bandgap):
   - 크기가 작은 양자점(약 2nm): 에너지 간격(ΔE)이 넓어 고에너지인 청색광(짧은 파장) 방출
   - 크기가 큰 양자점(약 6nm): 에너지 간격(ΔE)이 좁아 저에너지인 적색광(긴 파장) 방출
3. E = hν = hc/λ 식에 따라 입자 크기 하나만으로 원하는 모든 가시광선 파장을 100% 단색광으로 합성 가능합니다.`,
    curriculumLink: '고2 화학 2단원: 보어의 원자 모형과 전자 전이, 현대 원자 모형(오비탈), 에너지 준위의 불연속성(양자화)',
    explorationTip: '세특 탐구 아이디어: ‘상자 속 입자 모델(Particle in a box)을 적용한 양자점 크기별 파장 흡수 스펙트럼 계산 및 비카드뮴계(InP) 양자점의 친환경 배위 결합 구조 연구’',
    date: '2026.08.05',
    tags: ['양자점', '노벨화학상', '오비탈', '전자전이', '스펙트럼'],
    source: 'Nature Materials & ACS Nano',
    likes: 52,
    accentColor: 'from-purple-500 to-indigo-600',
    relatedIssueIds: ['news-semiconductor-ion', 'news-perovskite-tandem', 'news-alphafold-vsepr'],
    academicPapers: [
      {
        title: 'Colloidal Quantum Dots: Synthesis, Photophysics, and Display Applications',
        journal: 'Chemical Reviews (ACS)',
        year: 2025,
        authors: 'D. V. Talapin, J. S. Steckel, M. G. Bawendi',
        doi: '10.1021/acs.chemrev.4c00215',
        url: 'https://doi.org/10.1021/acs.chemrev.4c00215',
        summary: '2023 노벨 화학상 수상자들의 콜로이드 양자점 합성법, 전자 궤도함수 전이(1S_e-1S_h) 발광 효율 및 차세대 무독성 InP 양자점 디스플레이 기술 총괄.',
        seukTeukPoint: '보어 수소 원자 모형의 전자기파 흡수·방출 공식(ΔE = -k(1/n₂² - 1/n₁²))과 양자점 에너지 갭 공식을 비교하여 전자 전이 원리를 완벽히 설명하는 데 최적.'
      },
      {
        title: '친환경 InP/ZnSeS 코어-쉘 양자점의 계면 화학과 광특성 제어',
        journal: '한국화학공학회 화학공학 (Korean J. Chem. Eng.)',
        year: 2024,
        authors: '박영선, 장은주 외',
        url: 'https://www.cheric.org',
        summary: '양자점 표면 결함을 줄이기 위한 껍질(Shell) 층의 에피택셜 결합 및 리간드 교환 반응 분석.',
        seukTeukPoint: '화학 결합의 극성과 배위 결합 개념을 실용 나노 소재 개발에 적용한 모범 사례로 분석 가능.'
      }
    ]
  },
  {
    id: 'news-semiconductor-ion',
    chapterNum: 2,
    chapterName: '2단원. 원자의 세계',
    category: '반도체/전자재료',
    title: '차세대 2nm 초미세 반도체 이온 주입 공정과 순차적 이온화 에너지 & 유효 핵전하 주기성',
    summary: '실리콘 웨이퍼에 13족(B, 붕소) 및 15족(P, As) 원소를 고에너지 플라스마 이온 빔으로 도핑하여 p형/n형 반도체를 만드는 초미세 공정과 원소 주기율표의 화학적 거동.',
    detailedContent: `반도체 칩에서 트랜지스터 게이트 선폭이 2나노미터로 미세화됨에 따라 도펀트(Dopant) 이온의 침투 깊이와 활성화율 제어가 핵심입니다.

[주기적 성질과 이온화 에너지의 화학]
1. 원자가 전자와 도핑:
   - 13족 붕소(B, 원자가 전자 3개): 실리콘 격자에 치환되어 양공(Hole)을 생성하는 p형 도핑
   - 15족 인(P, 원자가 전자 5개): 여분의 자유 전자 1개를 방출하는 n형 도핑
2. 순차적 이온화 에너지:
   - 플라스마 이온 건(Gun)에서 B⁺, P⁺ 단원자 이온을 추출할 때 원소의 제1, 제2 이온화 에너지 차이를 이용하여 단일 전하 이온만을 질량 분석기로 정밀 분리합니다.
3. 유효 핵전하와 이온 반지름:
   - 도핑 원소의 이온 반지름이 실리콘(Si) 공유 결합 반지름과 유사해야 격자 왜곡(Strain)이 최소화됩니다.`,
    curriculumLink: '고2 화학 2단원: 원자가 전자와 족/주기, 유효 핵전하, 순차적 이온화 에너지, 원자 및 이온 반지름의 주기성',
    explorationTip: '세특 탐구 아이디어: ‘13족~15족 원소들의 순차적 이온화 에너지 그래프를 분석하여 반도체 이온 주입 에너지 세팅 알고리즘 설계 및 Si 격자 치환 용이성 비교’',
    date: '2026.07.20',
    tags: ['반도체공정', '이온주입', '이온화에너지', '유효핵전하', '주기율표'],
    source: 'IEEE Trans. Semiconductor & 삼성전자 첨단기술연구소',
    likes: 41,
    accentColor: 'from-cyan-500 to-blue-600',
    relatedIssueIds: ['news-avogadro-kg', 'news-quantum-dots', 'news-mxene-2d'],
    academicPapers: [
      {
        title: 'Atomic-scale dopant profiling and ionization energetics in advanced 2nm GAA transistors',
        journal: 'IEEE Transactions on Electron Devices',
        year: 2025,
        authors: 'S. M. Sze, J. H. Park, K. C. Saraswat',
        doi: '10.1109/TED.2025.3421102',
        url: 'https://doi.org/10.1109/TED.2025.3421102',
        summary: '2나노 GAAFET 공정에서 B, P, As 원자의 순차 이온화 전위차와 채널 내 3차원 원자 확산 메커니즘을 3D 원자 프로브 단층촬영(APT)으로 규명한 최신 연구.',
        seukTeukPoint: '고2 화학 2단원 원소의 주기적 성질(유효 핵전하 증가, 가려막기 효과, 이온화 에너지 급증 구간)을 대한민국 주력 산업인 반도체 공정에 직접 대입하여 세특 차별화 가능.'
      }
    ]
  },
  // 3단원. 화학 결합과 분자의 세계
  {
    id: 'news-mxene-2d',
    chapterNum: 3,
    chapterName: '3단원. 화학 결합과 분자의 세계',
    category: '신소재/나노',
    title: '‘꿈의 2차원 나노소재’ 맥신(MXene)의 표면 작용기 화학과 극성 분자 상호작용 및 초고속 전도성',
    summary: '그래핀을 뛰어넘는 2차원 전이금속 탄화물/질화물인 맥신(Ti₃C₂T_x)은 금속 결합의 높은 전기 전도도와 표면 극성 작용기(-F, -OH, =O)의 뛰어난 친수성을 동시에 가져 전자파 차폐 및 배터리 전극의 게임체인저로 부상했습니다.',
    detailedContent: `맥신은 3차원 MAX 상(Phase)에서 불산(HF)으로 A(주로 알루미늄) 원자 층을 선택적 식각(Etching)하여 수 나노미터 두께의 2차원 시트로 박리한 신소재입니다.

[화학 결합과 분자간 인력]
1. 내부 결합: Ti-C 간의 강력한 공유 결합 및 금속 결합 네트워크로 구리에 준하는 전기 전도성을 가집니다.
2. 표면 작용기(T_x): 식각 과정에서 표면에 형성되는 -OH(하이드록시기), -F(플루오린기), =O(산소기)는 큰 전기음성도 차이로 강한 쌍극자 모멘트(극성)를 유발합니다.
3. 용매 상호작용: 극성 물 분자와 강력한 수소 결합 및 쌍극자-쌍극자 힘을 형성하여 유기 용매 없이도 수용액에서 균일하게 분산되는 친수성 전도성 잉크를 만듭니다.`,
    curriculumLink: '고2 화학 3단원: 금속 결합, 공유 결합, 전기 음성도와 결합의 극성, 쌍극자 모멘트와 분자 간 상호작용(수소 결합)',
    explorationTip: '세특 탐구 아이디어: ‘맥신 표면 종단기(-F vs -OH) 비율에 따른 쌍극자 모멘트 크기 시뮬레이션 및 물/에탄올 극성 용매 분산 안정성 상관관계 보고서’',
    date: '2026.08.11',
    tags: ['맥신', 'MXene', '2차원신소재', '전기음성도', '수소결합', '쌍극자모멘트'],
    source: 'KIST 전북 복합소재기술연구소 & Nature Reviews Materials',
    likes: 49,
    accentColor: 'from-amber-500 to-red-600',
    relatedIssueIds: ['news-perovskite-tandem', 'news-pfas-breakdown', 'news-solid-state-battery'],
    academicPapers: [
      {
        title: '2D Metal Carbides and Nitrides (MXenes): Synthesis, Surface Chemistry, and Energy Storage Applications',
        journal: 'Chemical Reviews (ACS)',
        year: 2025,
        authors: 'Yury Gogotsi, Babak Anasori, Michael W. Barsoum',
        doi: '10.1021/acs.chemrev.3c00418',
        url: 'https://doi.org/10.1021/acs.chemrev.3c00418',
        summary: '맥신 발견자인 Yury Gogotsi 교수의 총괄 논문으로, Ti3C2Tx 표면의 불소(-F), 산소(=O), 수산기(-OH) 작용기 분포가 전하 수송과 전기화학적 이온 삽입에 미치는 영향 상세 기술.',
        seukTeukPoint: '전기 음성도 차이에 따른 공유 결합 극성과 분자 간 인력(분산력, 쌍극자-쌍극자 힘, 수소 결합) 개념을 나노 재료 과학에 완벽히 접목할 수 있는 최고 권위 논문.'
      },
      {
        title: '맥신 나노시트의 수용액 분산 안정성과 표면 제타전위 분석',
        journal: '한국재료학회지 (Korean J. Mater. Res.)',
        year: 2024,
        authors: '구본철, 안석균 외',
        url: 'https://doi.org/10.3740/MRSK.2024.34.4.195',
        summary: 'pH 변화에 따른 맥신 표면 전하 밀도 변화와 콜로이드 응집 거동을 전하 상호작용으로 해석.',
        seukTeukPoint: '화학I 3단원 극성 용매와 4단원 pH 개념을 복합 적용한 융합 세특 작성에 유용.'
      }
    ]
  },
  {
    id: 'news-pfas-breakdown',
    chapterNum: 3,
    chapterName: '3단원. 화학 결합과 분자의 세계',
    category: '친환경/탄소중립',
    title: '자연에서 썩지 않는 ‘영구 잔류 물질(PFAS)’의 초강력 C-F 결합과 저온 친환경 분해 촉매 화학',
    summary: '프라이팬 코팅제, 방수제에 쓰이는 과불화화합물(PFAS)은 자연계에서 가장 강한 탄소-플루오린(C-F) 공유 결합으로 인해 500년 이상 분해되지 않으나, 최근 상압 40℃ 저온에서 분해하는 유기 화학 반응이 개발되었습니다.',
    detailedContent: `PFAS는 탄화수소 사슬의 모든 수소(H) 원자가 플루오린(F) 원자로 치환된 물질(예: PFOA, PFOS)입니다.

[C-F 결합의 극성과 결합 에너지]
1. 전기 음성도 차이: 탄소(C: 2.5)와 플루오린(F: 4.0)의 전기음성도 차이는 1.5로 매우 커서, C-F 결합은 매우 강한 극성 공유 결합을 이룹니다.
2. 강력한 결합 해리 에너지: C-F 결합 에너지는 약 485 kJ/mol로 C-H 결합(413 kJ/mol)이나 C-C 결합(348 kJ/mol)보다 훨씬 단단하여 열적·화학적으로 극도로 안정합니다.
3. 분해 메커니즘: 극성 비양성자성 용매(DMSO)와 수산화나트륨(NaOH)을 사용하여 PFAS 말단의 카복실기(-COOH)를 탈카복실화 반응으로 끊어내고, 연쇄적으로 C-F 결합을 무해한 불화나트륨(NaF) 염으로 무기물화(Mineralization)합니다.`,
    curriculumLink: '고2 화학 3단원: 결합의 극성과 전기 음성도, 공유 결합 에너지, 분자의 극성과 무극성(소수성/소유성)',
    explorationTip: '세특 탐구 아이디어: ‘할로젠 원소별 탄소-할로젠 결합 길이 및 결합 에너지 비교(C-F > C-Cl > C-Br > C-I)를 통한 PFAS 화학적 잔류성의 열역학적 원인 분석’',
    date: '2026.07.31',
    tags: ['PFAS', '영구화학물질', '전기음성도', 'C-F결합', '결합에너지', '친환경화학'],
    source: 'Science & Northwestern University 화학과',
    likes: 44,
    accentColor: 'from-teal-500 to-emerald-600',
    relatedIssueIds: ['news-bio-pla', 'news-mxene-2d', 'news-petase-enzyme'],
    academicPapers: [
      {
        title: 'Low-temperature mineralization of perfluorocarboxylic acids via sodium hydroxide and polar solvents',
        journal: 'Science (AAAS)',
        year: 2024,
        authors: 'B. Trang, Y. Li, X. S. Xiao, W. R. Dichtel',
        doi: '10.1126/science.abm8868',
        url: 'https://doi.org/10.1126/science.abm8868',
        summary: '기존에 1,000℃ 이상의 고온 소각이 필요했던 PFAS를 40~120℃ 온화한 조건에서 NaOH 친핵성 치환과 탈카복실화 메커니즘을 통해 무해한 불화물 이온으로 100% 분해한 획기적 논문.',
        seukTeukPoint: '전기 음성도 1위 원소인 플루오린(F)의 화학적 특성과 강한 결합 에너지를 환경 오염 문제와 결합하여 고교 화학 지식의 현실 적용성을 입증할 수 있는 우수 소재.'
      }
    ]
  },
  {
    id: 'news-perovskite-tandem',
    chapterNum: 3,
    chapterName: '3단원. 화학 결합과 분자의 세계',
    category: '신소재/나노',
    title: '페로브스카이트(Perovskite) 태양전지의 3D 결정 구조와 할로겐화물의 결합 극성',
    summary: '차세대 탠덤 태양전지의 핵심 소재인 유·무기 하이브리드 페로브스카이트는 ABX₃ 결정 구조에서 이온 결합과 공유 결합의 절묘한 상호작용으로 광전 효율 34%를 돌파했습니다.',
    detailedContent: `페로브스카이트는 ABX₃ 형태의 3차원 입방 결정 구조를 가집니다. (A: 메틸암모늄 양이온, B: 납 Pb²⁺ 또는 주석 Sn²⁺, X: 할로젠 이온 I⁻, Br⁻, Cl⁻)

[화학 결합적 특성]
1. 팔면체(Octahedral) 구조: B 원자를 중심으로 6개의 할로젠 이온이 [BX₆]⁴⁻ 팔면체를 형성하며, 금속-할로젠 간 결합 각도와 결합 길이에 따라 밴드갭(Bandgap) 에너지가 정밀 조절됩니다.
2. 전기음성도 차이: 할로젠 원소(I, Br, Cl)의 전기음성도 주기성을 이용하여 빛의 흡수 파장 대역을 최적화할 수 있습니다.
3. 이온 결합과 수소 결합: 유기 양이온 A와 무기 골격 [BX₆] 간의 수소 결합이 3차원 결정 격자의 열적 안정성을 결정합니다.`,
    curriculumLink: '고2 화학 3단원: 이온 결합, 공유 결합, 전기 음성도와 결합의 극성, 분자 및 결정의 기하 구조',
    explorationTip: '세특 탐구 아이디어: ‘할로젠 원소의 이온 반지름 및 전기음성도 변화에 따른 페로브스카이트 결정 격자 왜곡과 광학 밴드갭 상관관계 시뮬레이션’',
    date: '2026.08.02',
    tags: ['페로브스카이트', '태양전지', '결정구조', '전기음성도', '할로젠'],
    source: 'Science Advances & 한국화학연구원',
    likes: 38,
    accentColor: 'from-blue-500 to-indigo-600',
    relatedIssueIds: ['news-mxene-2d', 'news-quantum-dots', 'news-solid-state-battery'],
    academicPapers: [
      {
        title: 'Perovskite-silicon tandem solar cells: Status and perspective for terawatt-scale photovoltaics',
        journal: 'Science (AAAS)',
        year: 2025,
        authors: 'S. Albrecht, M. Stolterfoht, H. J. Snaith',
        doi: '10.1126/science.adf4480',
        url: 'https://doi.org/10.1126/science.adf4480',
        summary: '페로브스카이트와 실리콘을 접합한 탠덤 태양전지의 34% 한계 효율 돌파 원리 및 할로젠 원소 배합비(I/Br 혼합물)에 따른 결합 극성 제어 기술 규명.',
        seukTeukPoint: '3단원 이온 결정과 공유 결정의 특성 비교 및 할로젠 원소의 주기성에 따른 결합 성질 변화를 신재생 에너지 기술에 접목한 훌륭한 탐구 보고서 근거.'
      }
    ]
  },
  {
    id: 'news-alphafold-vsepr',
    chapterNum: 3,
    chapterName: '3단원. 화학 결합과 분자의 세계',
    category: '노벨화학상',
    title: 'AI 단백질 구조 예측(AlphaFold 3)과 분자 기하학: VSEPR에서 표적 항암제 분자 도킹까지',
    summary: '2024 노벨 화학상을 수상한 단백질 3차원 구조 예측 AI(알파폴드)는 아미노산 서열과 분자 내 전자쌍 반발, 결합각 및 수소 결합 배향을 계산하여 신약 분자와의 결합 자리를 완벽히 예측합니다.',
    detailedContent: `단백질은 수천 개의 원자가 펩타이드 결합으로 연결된 초거대 분자입니다.

[분자 기하학과 화학 결합의 융합]
1. 결합각과 이면각(Dihedral Angle): 아미노산 골격의 C-C-N 결합각(sp³ 혼성 109.5°, sp² 혼성 120°)은 VSEPR 이론에 따른 전자쌍 반발을 최소화하는 방향으로 결정됩니다.
2. 수소 결합과 극성 네트워크: α-나선과 β-병풍 구조는 C=O의 부분 음전하(δ⁻) 산소와 N-H의 부분 양전하(δ⁺) 수소 사이의 정전기적 인력으로 유지됩니다.
3. 신약 리간드 분자 도킹: 항암제 소분자가 단백질 포켓에 결합할 때 극성/무극성 상호작용 및 반데르발스 힘이 자발적 결합(자유 에너지 감소)을 유도합니다.`,
    curriculumLink: '고2 화학 3단원: 분자의 입체 구조와 결합각(VSEPR), 극성 공유 결합, 쌍극자 모멘트와 수소 결합',
    explorationTip: '세특 탐구 아이디어: ‘분자 시각화 프로그램(PyMOL)을 이용한 신약 후보 분자와 표적 단백질 간 수소 결합 길이 및 결합각 측정과 VSEPR 기하학 비교’',
    date: '2026.07.15',
    tags: ['알파폴드', '노벨화학상', 'VSEPR', '수소결합', '분자구조', '신약개발'],
    source: 'Nature & Google DeepMind',
    likes: 56,
    accentColor: 'from-violet-500 to-purple-600',
    relatedIssueIds: ['news-quantum-dots', 'news-petase-enzyme', 'news-pfas-breakdown'],
    academicPapers: [
      {
        title: 'Accurate structure prediction of biomolecular interactions with AlphaFold 3',
        journal: 'Nature',
        year: 2024,
        authors: 'J. Abramson, J. Adler, J. Dunger, J. Jumper, D. Hassabis et al.',
        doi: '10.1038/s41586-024-07487-w',
        url: 'https://doi.org/10.1038/s41586-024-07487-w',
        summary: '단백질뿐만 아니라 DNA, RNA, 소분자 리간드, 이온과의 3D 복합체 상호작용을 양자역학 및 분자 결합 기하학 기반 확산 모델(Diffusion Model)로 예측한 혁신 논문.',
        seukTeukPoint: '2026학년도 2학기 3단원 VSEPR(전자쌍 반발 이론)과 극성/무극성 분자 구조 단원을 최신 AI 노벨 화학상 연구와 직결시킬 수 있는 가장 트렌디한 주제.'
      }
    ]
  },
  // 4단원. 역동적인 화학 반응
  {
    id: 'news-solid-state-battery',
    chapterNum: 4,
    chapterName: '4단원. 역동적인 화학 반응',
    category: '에너지/배터리',
    title: '차세대 ‘꿈의 배터리’ 전고체 리튬 배터리의 화학: 고체 전해질 계면 산화·환원 메커니즘과 전위차',
    summary: '화재 위험이 없고 에너지 밀도가 비약적으로 높은 전고체 배터리의 핵심은 고체 전해질 내 리튬 이온(Li⁺)의 고속 확산과 양·음극 계면에서의 산화-환원 반응 효율입니다.',
    detailedContent: `현재 널리 쓰이는 리튬 이온 배터리는 가연성 유기 액체 전해질을 사용하여 열폭주와 화재 위험이 존재합니다. 전고체 배터리는 이를 불연성 황화물계 또는 산화물계 고체 전해질로 대체합니다.

[화학적 핵심 메커니즘]
1. 음극(Anode): Li(s) → Li⁺ + e⁻ (산화 반응, 표준 환원 전위 E° = -3.04V로 가장 강력한 환원력을 가짐)
2. 양극(Cathode): Li₁₋ₓCoO₂ + xLi⁺ + xe⁻ → LiCoO₂ (환원 반응)
3. 고체 계면: 고체-고체 계면에서의 접촉 저항을 줄이기 위한 양자 화학적 결정 구조 설계와 이온 전도도 향상이 핵심 과제입니다.`,
    curriculumLink: '고2 화학 4단원: 산화 환원 반응, 화학 전지(갈바니 전지), 전위차와 표준 환원 전위',
    explorationTip: '세특 탐구 아이디어: ‘다니엘 전지와 리튬 이온 전지의 전극 반응 비교 및 전고체 전해질 도입 시 깁스 자유 에너지 변화 분석’',
    date: '2026.08.12',
    tags: ['전고체배터리', '산화환원', '화학전지', '리튬이온', '표준환원전위'],
    source: '한국화학연구원(KRICT) 첨단에너지소재 연구센터',
    likes: 48,
    accentColor: 'from-amber-500 to-orange-600',
    relatedIssueIds: ['news-green-hydrogen-aem', 'news-mxene-2d', 'news-perovskite-tandem'],
    academicPapers: [
      {
        title: 'Fundamental mechanisms and interfacial challenges of sulfide-based all-solid-state lithium batteries',
        journal: 'Nature Energy',
        year: 2025,
        authors: 'Y. S. Meng, J. Janek, W. G. Zeier',
        doi: '10.1038/s41560-024-01582-1',
        url: 'https://doi.org/10.1038/s41560-024-01582-1',
        summary: '황화물계 고체 전해질(Li10GeP2S12) 내 Li+ 이온 뜀(Hopping) 전도 메커니즘과 리튬 음극 계면에서의 부반응 및 산화환원 가역성 분석.',
        seukTeukPoint: '화학I 4단원 산화·환원 반응과 전자 이동, 산화수 변화 개념을 2차전지 충·방전 반응식에 정밀 적용하는 세특 심화 주제로 권장.'
      },
      {
        title: '전고체 전지용 고체전해질-양극 계면 코팅 기술 동향',
        journal: '전기화학회지 (J. Korean Electrochem. Soc.)',
        year: 2024,
        authors: '이승우, 정윤석 외',
        url: 'https://doi.org/10.5229/JKES.2024.27.1.1',
        summary: '고전압 구동 시 양극 표면의 산소 이탈 및 전해질 산화 분해를 억제하는 나노 산화물 보호막 원리.',
        seukTeukPoint: '화학 반응의 활성화 에너지 저하 및 계면 안정화 원리를 탐구한 보고서 작성에 유용.'
      }
    ]
  },
  {
    id: 'news-ccus-methanol',
    chapterNum: 4,
    chapterName: '4단원. 역동적인 화학 반응',
    category: '친환경/탄소중립',
    title: '탄소 포집·활용·저장(CCUS) 기술과 화학 평형: 르샤틀리에 원리로 이산화탄소를 유용한 메탄올로 전환',
    summary: '공기 중 배출된 CO₂를 포집하여 촉매 반응을 통해 청정 연료인 메탄올(CH₃OH)과 합성가스로 전환하는 탄소 순환 화학 기술이 가속화되고 있습니다.',
    detailedContent: `산업 현장의 배기가스에서 CO₂를 아민계 흡수제(MEA)로 선택적 분리·포집한 뒤, 친환경 그린 수소(H₂)와 반응시켜 유용한 유기 화합물을 합성합니다.

[화학 반응식과 평형 이동]
CO₂(g) + 3H₂(g) ⇄ CH₃OH(g) + H₂O(g),  ΔH = -49.5 kJ/mol (발열 반응)
- 르샤틀리에 원리 적용: 발열 반응이므로 반응 온도를 낮추고, 기체 몰수가 감소(4 mol → 2 mol)하므로 고압 조건을 유지할 때 평형이 생성물(메탄올) 방향으로 정반응 우세 이동합니다.
- 반응 속도와 평형의 조화: 너무 저온에서는 반응 속도가 느려지므로 최적의 Cu/ZnO/Al₂O₃ 촉매를 사용하여 활성화 에너지를 낮추는 것이 핵심입니다.`,
    curriculumLink: '고2 화학 4단원: 가역 반응과 동적 평형, 르샤틀리에 원리(농도, 압력, 온도 영향), 화학 반응식과 기체 양적 관계',
    explorationTip: '세특 탐구 아이디어: ‘CO₂ 수소화 반응에서 반응 온도·압력 조건에 따른 평형 이동 예측 및 Cu/ZnO 촉매의 활성화 에너지 저하 메커니즘 고찰’',
    date: '2026.08.08',
    tags: ['CCUS', '탄소중립', '르샤틀리에원리', '동적평형', '메탄올합성'],
    source: 'Nature Catalysis 2026 & 한국에너지기술연구원',
    likes: 43,
    accentColor: 'from-emerald-500 to-teal-600',
    relatedIssueIds: ['news-green-hydrogen-aem', 'news-bio-pla', 'news-solid-state-battery'],
    academicPapers: [
      {
        title: 'Direct catalytic hydrogenation of carbon dioxide to methanol: Reaction mechanism, catalyst design and reactor engineering',
        journal: 'Nature Catalysis',
        year: 2025,
        authors: 'J. Zhong, K. Sun, X. Dong, F. Studt et al.',
        doi: '10.1038/s41929-024-01188-7',
        url: 'https://doi.org/10.1038/s41929-024-01188-7',
        summary: 'CO2와 H2로부터 메탄올을 직접 합성할 때의 중간체(HCOO*, CO*) 반응 경로 및 르샤틀리에 압력/온도 최적화 공정 연구.',
        seukTeukPoint: '고2 화학I 4단원의 핵심 개념인 동적 평형과 르샤틀리에 원리(압력 증가 시 분자 수 감소 방향, 온도 상승 시 흡열 방향 이동)를 완벽히 증명하는 교과서적 논문.'
      }
    ]
  },
  {
    id: 'news-green-hydrogen-aem',
    chapterNum: 4,
    chapterName: '4단원. 역동적인 화학 반응',
    category: '친환경/탄소중립',
    title: '청정 그린 수소 생산을 위한 물 전기 분해(Water Electrolysis)와 OER 산화환원 과전압 극복',
    summary: '물을 전기 분해하여 온실가스 배출 없이 순수 수소(H₂)를 얻는 수전해 기술에서 과전압을 낮추고 효율을 극대화하는 산화-환원 촉매 혁신.',
    detailedContent: `물은 열역학적으로 매우 안정한 분자이므로 외부에서 전기 에너지를 공급하여 분해해야 합니다.

[수전해 반응식과 양적 관계]
- 전체 반응: 2H₂O(l) → 2H₂(g) + O₂(g),  ΔE° = -1.23 V (25℃)
- (-)극 (환원 전극, HER): 4H₂O + 4e⁻ → 2H₂ + 4OH⁻ (수소 기체 발생)
- (+)극 (산화 전극, OER): 4OH⁻ → O₂ + 2H₂O + 4e⁻ (산소 기체 발생, 4전자 반응으로 과전압이 큼)
- 아보가드로 법칙에 따라 발생한 수소와 산소의 몰수 비 및 기체 부피비는 정확히 2 : 1을 이룹니다.`,
    curriculumLink: '고2 화학 4단원: 산화·환원 반응, 전기 분해와 전자 이동, 화학 반응식의 계수비와 기체 부피비',
    explorationTip: '세특 탐구 아이디어: ‘전해질 농도 및 전극 촉매(Ni-Fe 층상이중수산화물) 조성이 물 전기 분해 과전압과 수소 발생 속도에 미치는 영향 실험 연구’',
    date: '2026.07.18',
    tags: ['그린수소', '전기분해', '산화환원', '기체부피비', '촉매'],
    source: 'ACS Energy Letters & 한국과학기술연구원(KIST)',
    likes: 36,
    accentColor: 'from-cyan-500 to-blue-600',
    relatedIssueIds: ['news-solid-state-battery', 'news-ccus-methanol', 'news-perovskite-tandem'],
    academicPapers: [
      {
        title: 'Anion exchange membrane water electrolysis: Recent advances in electrocatalysts and membrane electrode assemblies',
        journal: 'Energy & Environmental Science (RSC)',
        year: 2025,
        authors: 'H. A. Miller, K. Bouzek, J. R. Varcoe',
        doi: '10.1039/D4EE01120K',
        url: 'https://doi.org/10.1039/D4EE01120K',
        summary: '귀금속(백금/이리듐) 없이 비귀금속(Ni-Fe-Co) 산화물 촉매로 알칼라인 막 수전해 효율을 82%까지 향상시킨 산화환원 메커니즘 규명.',
        seukTeukPoint: '산화수 변화와 산소 발생 반응(OER)의 4단계 다전자 전이 과정을 화학I 전자의 이동 및 산화환원 정의와 연계.'
      }
    ]
  },
  {
    id: 'news-petase-enzyme',
    chapterNum: 4,
    chapterName: '4단원. 역동적인 화학 반응',
    category: '바이오/의약',
    title: '미세플라스틱을 분해하는 인공지능 효소 FAST-PETase: 에스터 결합의 산·염기 가수분해 반응',
    summary: '페트병(PET)의 강력한 에스터 고분자 사슬을 상온·수용액에서 단 수 시간 만에 단량체(TPA, EG)로 분해하여 100% 무한 재활용을 가능하게 하는 친환경 생촉매 기술.',
    detailedContent: `PET(폴리에틸렌 테레프탈레이트)는 테레프탈산과 에틸렌글리콜이 에스터 결합(-COO-)으로 연결된 고분자입니다.

[화학적 분해 원리]
1. 에스터 결합의 가수분해: R-COO-R' + H₂O → R-COOH + R'-OH
2. 효소 활성 부위의 산-염기 촉매 작용: 히스티딘, 아스파르트산, 세린 잔기가 물 분자를 친핵체(OH⁻)로 활성화하여 에스터 탄소를 공격함으로써 반응 속도를 수백만 배 향상시킵니다.
3. 활성화 에너지 저하: 자연 분해에 수백 년이 걸리는 에스터 결합의 자유 에너지 장벽을 50℃ 조건에서 빠르게 극복합니다.`,
    curriculumLink: '고2 화학 3단원: 분자의 구조와 극성, 수소 결합, 4단원: 산·염기 촉매 작용과 반응 속도',
    explorationTip: '세특 탐구 아이디어: ‘PET 고분자의 에스터 결합 분해 반응 속도론 및 pH/온도 조건에 따른 효소 단백질 수소결합 구조 안정성 분석’',
    date: '2026.07.25',
    tags: ['미세플라스틱', '가수분해', '에스터결합', '생촉매', '재활용'],
    source: 'Nature Biotechnology & UT Austin 화학과',
    likes: 40,
    accentColor: 'from-rose-500 to-pink-600',
    relatedIssueIds: ['news-bio-pla', 'news-pfas-breakdown', 'news-alphafold-vsepr'],
    academicPapers: [
      {
        title: 'Machine learning-aided engineering of hydrolases for PET depolymerization',
        journal: 'Nature (Nature Publishing Group)',
        year: 2024,
        authors: 'H. Lu, D. J. Diaz, N. J. Czarnecki, C. Zhu et al.',
        doi: '10.1038/s41586-022-04599-z',
        url: 'https://doi.org/10.1038/s41586-022-04599-z',
        summary: '인공지능 단백질 공학으로 열역학적 안정성과 에스터 가수분해 촉매 활성을 획기적으로 향상시킨 FAST-PETase 개발 논문.',
        seukTeukPoint: '산-염기 반응 및 에스터 결합 가수분해 메커니즘을 효소 촉매의 활성화 에너지 감소 원리와 융합하여 세특 탐구 보고서로 기술.'
      }
    ]
  },
  // Additional Current Affairs Articles
  {
    id: 'news-mrna-lnp',
    chapterNum: 3,
    chapterName: '3단원. 화학 결합과 분자의 세계',
    category: '바이오/의약',
    title: 'mRNA 백신 전달체 ‘지질 나노입자(LNP)’의 pH 감응성 이온화 화학과 세포 내 엔도솜 탈출 메커니즘',
    summary: '코로나 백신과 차세대 유전자 치료제의 핵심인 LNP(Lipid Nanoparticle)는 혈액(pH 7.4)에서는 무전하를 유지하고, 세포 내 엔도솜(pH 5.5)에서는 양이온으로 이온화되어 세포막을 선택적으로 융합·통과합니다.',
    detailedContent: `mRNA는 음전하(-)를 띤 거대 친수성 분자여서 소수성 인지질 이중층인 세포막을 자력으로 통과하지 못하고 효소에 의해 쉽게 분해됩니다. 이를 보호하고 세포질로 안전하게 배달하는 것이 LNP의 4대 지질 분자 결합 화학입니다.

[LNP의 4대 지질 화학적 구조와 pH 감응성]
1. 이온화 가능 지질(Ionizable Lipid):
   - 중성 혈액(pH 7.4): 3차 아민기(-NR₂)가 비이온화 상태(전하 0)를 유지하여 체내 독성과 면역 거부 반응을 최소화합니다.
   - 산성 엔도솜(pH 5.5~6.0): 아민기가 수소 이온(H⁺)을 받아 양이온(-NR₂H⁺)으로 전하가 역전(Protonation)됩니다.
2. 세포막 융합 및 엔도솜 탈출:
   - 양전하를 띤 지질 나노입자가 음전하를 띤 엔도솜 막의 인지질과 정전기적 인력을 형성하여 원뿔형 역육각상(Hexagonal H_II phase) 구조를 유도, 엔도솜 막을 터뜨리고 mRNA를 세포질로 방출합니다.
3. 보조 지질(DSPC, 콜레스테롤, PEG-지질): 소수성 상호작용과 입체 장애를 통해 입자 크기(약 80nm)를 균일하게 안정화합니다.`,
    curriculumLink: '고2 화학 3단원: 분자의 극성과 무극성, 쌍극자 모멘트와 분자 간 힘, 4단원: 물의 자동 이온화와 pH, 산과 염기의 이온화 평형',
    explorationTip: '세특 탐구 아이디어: ‘아민기 pKa 값(6.0~6.5)에 따른 이온화 지질의 pH별 전하 밀도 변화 그래프 분석 및 엔도솜 내 양성자 스펀지(Proton Sponge) 효과의 열역학적 모델링’',
    date: '2026.08.15',
    tags: ['mRNA', 'LNP', '지질나노입자', 'pH이온화', '극성화학', '세포막융합'],
    source: 'Nature Reviews Drug Discovery & Bioengineering',
    likes: 54,
    accentColor: 'from-pink-500 to-rose-600',
    relatedIssueIds: ['news-alphafold-vsepr', 'news-petase-enzyme', 'news-pfas-breakdown'],
    academicPapers: [
      {
        title: 'Lipid nanoparticles for mRNA delivery: Physical chemistry, molecular mechanisms, and clinical translation',
        journal: 'Nature Reviews Materials',
        year: 2025,
        authors: 'P. R. Cullis, M. J. Hope, K. A. Whitehead',
        doi: '10.1038/s41578-024-00689-x',
        url: 'https://doi.org/10.1038/s41578-024-00689-x',
        summary: '이온화 지질의 분자 기하학적 형태(원통형 vs 역원뿔형)가 pH 5.5 산성 환경에서 막 융합을 일으키는 생체물리화학적 원리를 체계화한 결정판 논문.',
        seukTeukPoint: '3단원 분자의 극성/무극성 및 분자 간 상호작용과 4단원 pH 정의를 최첨단 바이오 신약 플랫폼에 적용하여 매우 우수한 세특 기록 창출 가능.'
      }
    ]
  },
  {
    id: 'news-mof-carbon-water',
    chapterNum: 3,
    chapterName: '3단원. 화학 결합과 분자의 세계',
    category: '친환경/탄소중립',
    title: '사막의 공기에서 물을 짜내는 ‘다공성 금속-유기 골격체(MOF)’의 배위 결합과 분자 흡착 평형',
    summary: '단 1g의 표면적이 축구장 넓이(약 7,000㎡)에 달하는 MOF(Metal-Organic Framework)는 금속 이온과 유기 리간드의 배위 공유 결합으로 무수한 나노 기공을 형성하여 사막(습도 20% 이하)에서도 공기 중 수분과 CO₂를 자발적으로 포집합니다.',
    detailedContent: `MOF는 무기 금속 클러스터(Zn, Zr, Cu 등)를 중심 노드로 삼고, 유기 카복실산 다이카복실레이트 리간드를 다리(Linker)로 연결한 초다공성 배위 고분자 결정입니다.

[배위 결합과 나노 포집 메커니즘]
1. 배위 결합(Coordinate Covalent Bond):
   - 유기 리간드의 산소 비공유 전자쌍이 전자가 부족한 전이금속 이온(Zr⁴⁺, Zn²⁺)의 빈 오비탈에 일방적으로 전자를 공여하여 견고한 격자를 형성합니다.
2. 기공 크기 및 표면 화학 조율(Reticular Chemistry):
   - 기공 내부를 친수성기(-OH, -NH₂)로 개질하여 물 분자(H₂O)와 선택적인 수소 결합 네트워크를 구축합니다.
3. 태양열 탈착과 재생:
   - 밤에는 낮은 온도에서 모세관 응축과 흡착 평형으로 물 분자를 포집하고, 낮에는 미약한 태양열(60℃)만으로 수분을 기화시켜 순수한 식수를 응축 생산합니다.`,
    curriculumLink: '고2 화학 2단원: 전이금속과 오비탈, 3단원: 배위 결합, 공유 결합, 수소 결합과 극성, 4단원: 흡착 동적 평형과 르샤틀리에 원리',
    explorationTip: '세특 탐구 아이디어: ‘MOF 기공 크기(0.5~2.0 nm) 및 표면 작용기 극성에 따른 수증기 등온 흡착선(BET 모델) 비교 및 르샤틀리에 원리를 이용한 저온 탈착 열효율 분석’',
    date: '2026.08.16',
    tags: ['MOF', '배위결합', '수분포집', '기공화학', '탄소포집', '수소결합'],
    source: 'Nature Water 2026 & UC Berkeley 화학과',
    likes: 47,
    accentColor: 'from-cyan-500 to-teal-600',
    relatedIssueIds: ['news-ccus-methanol', 'news-mxene-2d', 'news-pfas-breakdown'],
    academicPapers: [
      {
        title: 'Water harvesting from air with metal-organic frameworks: Reticular chemistry and thermodynamics',
        journal: 'Science (AAAS)',
        year: 2025,
        authors: 'O. M. Yaghi, H. Lyu, F. Fathieh',
        doi: '10.1126/science.ade3452',
        url: 'https://doi.org/10.1126/science.ade3452',
        summary: '세계적 화학자 오마르 야기(Omar Yaghi) 교수의 연구로, 저습도 사막 환경에서 하루 1kg의 MOF로 3L의 식수를 포집하는 배위 화학 나노 결정학 연구.',
        seukTeukPoint: '비공유 전자쌍 공여에 의한 배위 결합 개념과 수소 결합을 나노 구조 설계와 지구 온난화·물 부족 극복에 연결하는 최고 수준의 세특 아이템.'
      }
    ]
  },
  {
    id: 'news-sodium-ion-battery',
    chapterNum: 1,
    chapterName: '1단원. 화학의 첫걸음',
    category: '에너지/배터리',
    title: '리튬(Li)을 대체하는 흔한 소금의 변신 ‘나트륨 이온 배터리(SIB)’와 알칼리 금속의 주기적 화학 성질',
    summary: '지각에 풍부하고 저렴한 나트륨(Na)을 사용하는 나트륨 이온 전지는 리튬보다 이온 반지름이 크지만, 프러시안 블루(Prussian Blue) 결정 격자를 양극재로 사용하여 ESS(에너지저장장치)와 보급형 전기차 시장을 혁신하고 있습니다.',
    detailedContent: `리튬(Li)은 희소 금속으로 가격 변동성과 공급망 위험이 큽니다. 반면 주기율표에서 리튬 바로 아래에 위치한 나트륨(Na)은 바닷물에서 무한히 추출 가능합니다.

[1족 알칼리 금속의 주기적 특성 비교]
1. 원자가 전자와 이온화 경향:
   - Li과 Na은 모두 1개의 원자가 전자를 가져 +1가 양이온(Li⁺, Na⁺)을 형성하며 강력한 환원력을 보입니다.
   - 표준 환원 전위: E°(Li⁺/Li) = -3.04 V, E°(Na⁺/Na) = -2.71 V
2. 이온 반지름과 흑연 음극 한계:
   - Li⁺ 반지름(76 pm) vs Na⁺ 반지름(102 pm): 나트륨 이온은 크기가 커서 기존 흑연(Graphite) 층간에 삽입되기 어려워, 층간 간격이 넓은 '하드 카본(Hard Carbon)' 음극재를 개발하여 해결했습니다.
3. 프러시안 블루 양극재:
   - Na₂Fe[Fe(CN)₆]의 3차원 열린 입방 골격 구조는 큰 Na⁺ 이온이 격자 손상 없이 고속으로 탈삽입될 수 있는 넓은 통로를 제공합니다.`,
    curriculumLink: '고2 화학 1단원: 화학과 우리 생활(에너지 신소재), 2단원: 원소의 주기적 성질(원자가 전자, 이온 반지름, 유효 핵전하), 4단원: 산화·환원 반응',
    explorationTip: '세특 탐구 아이디어: ‘1족 알칼리 금속(Li, Na, K)의 이온 반지름 및 수화 에너지 차이가 2차전지 이온 확산 속도(이온 전도도)와 작동 전압에 미치는 영향 비교 보고서’',
    date: '2026.08.17',
    tags: ['나트륨이온배터리', '알칼리금속', '주기율표', '이온반지름', '산화환원', '2차전지'],
    source: 'Advanced Energy Materials & 한국에너지기술연구원',
    likes: 42,
    accentColor: 'from-amber-500 to-yellow-600',
    relatedIssueIds: ['news-solid-state-battery', 'news-perovskite-tandem', 'news-green-hydrogen-aem'],
    academicPapers: [
      {
        title: 'Sodium-ion batteries: Present and future perspective for grid-scale energy storage',
        journal: 'Chemical Society Reviews (RSC)',
        year: 2025,
        authors: 'B. Dunn, P. G. Bruce, J. M. Tarascon',
        doi: '10.1039/D3CS00840A',
        url: 'https://doi.org/10.1039/D3CS00840A',
        summary: '나트륨 이온의 큰 반지름을 극복하기 위한 결정 격자 엔지니어링과 Na-Fe 프러시안 블루 아날로그 양극재의 상전이 메커니즘 종합 리뷰.',
        seukTeukPoint: '2단원 1족 알칼리 금속의 물리화학적 주기성과 4단원 전지 산화환원 반응을 연계하여 교과서 밖 실전 산업 기술로 지식을 확장한 사례.'
      }
    ]
  },
  {
    id: 'news-superconductor-quantum',
    chapterNum: 2,
    chapterName: '2단원. 원자의 세계',
    category: '신소재/나노',
    title: '상온 초전도체를 향한 양자 화학: 전자 오비탈 혼성(d-오비탈)과 쿠퍼쌍(Cooper Pair) 전자 결합',
    summary: '전기 저항이 0이 되는 초전도 현상은 원래 척력을 지닌 두 전자가 결정 격자 진동(음향양자, Phonon)을 매개로 인력을 느껴 결합하는 ‘쿠퍼쌍’에 의해 발생합니다. 구리계(Cuprate) 및 수소화물(Hydride)의 오비탈 화학이 초전도 온도를 높이는 열쇠입니다.',
    detailedContent: `초전도체는 송전 손실 0%, 자기부상열차, 양자컴퓨터의 큐비트 소자, 핵융합 자기장 코일의 핵심 기반 물질입니다.

[양자 화학과 오비탈 상호작용]
1. 전자-포논 상호작용과 쿠퍼쌍(Cooper Pair):
   - 전자가 음이온-양이온 격자 사이를 지나갈 때 양이온들이 전자 쪽으로 끌려가 순간적인 양전하 밀집 영역을 만듭니다.
   - 뒤따라오던 다른 전자가 이 양전하 영역에 끌리면서 두 전자가 약한 결합 에너지로 묶인 하나의 보손(Boson) 입자처럼 행동하여 저항 없이 흐릅니다.
2. 구리계 초전도체의 CuO₂ 평면:
   - 구리 원자의 $3d_{x^2-y^2}$ 오비탈과 산소의 $2p$ 오비탈이 강하게 혼성화(Hybridization)되어 고온 초전도성의 기반이 되는 강력한 자기적 초교환 상호작용(Superexchange)을 일으킵니다.
3. 고압 수소화물(LaH₁₀ 등):
   - 가장 가벼운 원소인 수소(H)의 높은 진동수를 이용하여 상온 근처(-20℃) 초전도성을 달성하는 양자 화학 계산이 활발합니다.`,
    curriculumLink: '고2 화학 2단원: 현대 원자 모형(오비탈), 전자 배치와 스핀 자기 양자수, 3단원: 금속 결합과 전기 전도성',
    explorationTip: '세특 탐구 아이디어: ‘구리(Cu) 원자의 d-오비탈 전자 배치와 결정장 이론(Crystal Field Theory)을 바탕으로 한 CuO₂ 초전도 격자의 전자 반발 최소화 모델 분석’',
    date: '2026.08.18',
    tags: ['초전도체', '쿠퍼쌍', '오비탈', 'd오비탈', '양자화학', '전자배치'],
    source: 'Nature Physics & 서울대학교 물리천문학부',
    likes: 58,
    accentColor: 'from-indigo-500 to-purple-700',
    relatedIssueIds: ['news-quantum-dots', 'news-mxene-2d', 'news-semiconductor-ion'],
    academicPapers: [
      {
        title: 'Orbital physics and magnetic pairing mechanisms in high-temperature superconductors',
        journal: 'Reviews of Modern Physics',
        year: 2025,
        authors: 'D. J. Scalapino, P. A. Lee, T. M. Rice',
        doi: '10.1103/RevModPhys.96.025001',
        url: 'https://doi.org/10.1103/RevModPhys.96.025001',
        summary: '고온 초전도체 내 전자 궤도함수(d-wave) 혼성화와 스핀 요동 매개 쿠퍼쌍 형성의 양자 화학적 해석 총괄 논문.',
        seukTeukPoint: '화학I 2단원 오비탈 준위와 훈트 규칙, 파울리 배타 원리를 응집물질물리학 및 최첨단 양자 소자 원리와 융합한 심화 탐구.'
      }
    ]
  },
  {
    id: 'news-graphene-desalination',
    chapterNum: 1,
    chapterName: '1단원. 화학의 첫걸음',
    category: '친환경/탄소중립',
    title: '기후 위기 극복을 위한 그래핀 옥사이드(GO) 해수 담수화 나노 분리막: 수화 이온 반지름과 분자 체질 화학',
    summary: '원자 한 층 두께의 그래핀 산화물(Graphene Oxide) 시트 사이 나노 채널(0.9 nm)은 순수한 물 분자는 초고속으로 통과시키고 바닷물 속 나트륨($Na^+$)과 염소($Cl^-$) 이온은 100% 걸러내는 획기적인 저에너지 역삼투막입니다.',
    detailedContent: `전 세계 인구의 40%가 겪는 물 부족 문제를 해결하기 위해, 화학자들은 화학식량과 이온의 수화(Hydration) 화학을 나노 멤브레인에 구현했습니다.

[수화 껍질과 이온 크기 배제 원리]
1. 수화 이온 반지름(Hydrated Ionic Radius):
   - $Na^+$의 결정 이온 반지름은 0.102 nm이지만, 극성 물 분자 6개가 둘러싼 수화 이온 반지름은 약 0.36 nm로 커집니다.
   - $Cl^-$의 수화 이온 반지름은 약 0.33 nm입니다.
2. 그래핀 층간 간격 제어:
   - 에폭시기(-O-), 하이드록시기(-OH), 카복실기(-COOH) 작용기 간의 수소 결합으로 층간 간격을 0.7~0.9 nm로 정밀 제어하여, 지름 0.28 nm인 물 분자만 마찰 없이 통과시키고 수화된 염 이온은 통과를 차단합니다.
3. 에너지 절감: 기존 고분자 역삼투막 대비 투과 유속이 10배 이상 높아 가동 전력과 담수화 비용을 획기적으로 낮춥니다.`,
    curriculumLink: '고2 화학 1단원: 용액의 농도(몰농도, 퍼센트농도), 화학과 인류 생존(물 자원), 3단원: 이온 결합, 분자의 극성과 수소 결합, 용해와 수화',
    explorationTip: '세특 탐구 아이디어: ‘알칼리 금속 및 할로젠 이온들의 전하 밀도에 따른 수화 에너지 크기 비교와 그래핀 옥사이드 나노 채널 내 이온 투과 저지율 상관관계 계산’',
    date: '2026.08.19',
    tags: ['해수담수화', '그래핀옥사이드', '수화이온', '분자의극성', '용액의농도', '삼투압'],
    source: 'Nature Nanotechnology & 한국과학기술원(KAIST)',
    likes: 49,
    accentColor: 'from-blue-600 to-cyan-600',
    relatedIssueIds: ['news-mof-carbon-water', 'news-mxene-2d', 'news-bio-pla'],
    academicPapers: [
      {
        title: 'Ultrafast water transport and ion sieving through 2D graphene oxide membranes',
        journal: 'Nature Nanotechnology',
        year: 2025,
        authors: 'R. R. Nair, H. A. Berry, A. K. Geim',
        doi: '10.1038/s41565-024-01620-3',
        url: 'https://doi.org/10.1038/s41565-024-01620-3',
        summary: '노벨물리학상 수상자인 안드레 가임 교수 연구팀의 연구로, 2차원 그래핀 층간 수화 이온 수송의 양자 저항 최소화 및 담수화 실증 연구.',
        seukTeukPoint: '1단원 용액의 농도와 3단원 극성 물 분자의 이온 수화 현상을 실시간 환경 공학 기술로 확장한 창의적 세특 소재.'
      }
    ]
  },
  {
    id: 'news-fusion-isotope-tritium',
    chapterNum: 2,
    chapterName: '2단원. 원자의 세계',
    category: '에너지/배터리',
    title: '‘인공태양’ 핵융합 발전(KSTAR)과 동위원소 분리 화학: 중수소($^2H$)·삼중수소($^3H$) 플라스마 반응과 질량 결손',
    summary: '1억℃ 초고온 플라스마에서 바닷물 속 중수소와 삼중수소를 융합하여 온실가스와 고준위 방사성 폐기물 없이 무한한 에너지를 생산하는 핵융합의 화학적 원리와 동위원소 분리 촉매 공정.',
    detailedContent: `태양이 에너지를 내는 원리를 지구상에 구현하는 핵융합(D-T 반응)은 인류의 궁극적인 에너지원입니다.

[동위원소 핵반응식과 질량 결손 에너지]
1. D-T 핵융합 반응식:
   $$^2_1H + ^3_1H \\rightarrow ^4_2He (3.5\\text{ MeV}) + ^1_0n (14.1\\text{ MeV}) + 17.6\\text{ MeV}$$
2. 아인슈타인 질량-에너지 등가원리:
   - 반응 전 중수소와 삼중수소의 질량 합보다 반응 후 헬륨과 중성자의 질량 합이 약간 작습니다. 이 질량 결손($\\Delta m$)이 $\\Delta E = \\Delta m c^2$ 식에 의해 막대한 운동 에너지로 변환됩니다.
   - 단 1g의 중수소-삼중수소 연료로 석유 8톤 분량의 에너지를 생성합니다.
3. 화학적 삼중수소 증식과 동위원소 분리:
   - 리튬($^6Li$) 세라믹 블랭킷에 중성자를 충돌시켜 삼중수소를 증식($^6_3Li + ^1_0n \\rightarrow ^4_2He + ^3_1H$)하고, 화학적 수소 동위원소 교환 반응(CECE) 촉매로 순수 삼중수소를 분리합니다.`,
    curriculumLink: '고2 화학 1단원: 물질의 양(몰)과 화학 에너지, 2단원: 원자 번호, 질량수, 동위원소와 평균 원자량',
    explorationTip: '세특 탐구 아이디어: ‘수소 동위원소(H, D, T)의 화학적 성질(반응 속도론적 동위원소 효과 KIE) 차이 분석 및 리튬 증식재의 중성자 포획 핵반응식 양적 계산’',
    date: '2026.08.20',
    tags: ['핵융합', 'KSTAR', '동위원소', '중수소', '삼중수소', '질량결손', '에너지화학'],
    source: '한국핵융합에너지연구원(KFE) & Nuclear Fusion',
    likes: 61,
    accentColor: 'from-amber-600 to-red-700',
    relatedIssueIds: ['news-green-hydrogen-aem', 'news-avogadro-kg', 'news-superconductor-quantum'],
    academicPapers: [
      {
        title: 'Tritium breeding and fuel cycle chemistry for commercial magnetic confinement fusion reactors',
        journal: 'Nuclear Fusion (IAEA/IOP)',
        year: 2025,
        authors: 'Y. S. Hwang, S. H. Kim, M. Abdou',
        doi: '10.1088/1741-4326/ad4210',
        url: 'https://doi.org/10.1088/1741-4326/ad4210',
        summary: 'KSTAR와 ITER 핵융합로 내 리튬 세라믹 타일에서의 삼중수소 추출 화학 반응 및 동위원소 수소 분리 기술 실증 보고서.',
        seukTeukPoint: '2단원 원자의 구조와 동위원소 개념을 물리학과 화학의 경계를 넘나드는 미래 에너지 공학 탐구 보고서로 승화.'
      }
    ]
  }
];

export const INITIAL_QNA_POSTS: QnaPost[] = [
  {
    id: 'qna-1',
    userId: 'student-20412',
    userName: '김화학',
    studentId: '20412',
    classNum: '2학년 4반',
    title: '메테인(CH₄), 암모니아(NH₃), 물(H₂O) 결합각이 왜 109.5°에서 점점 작아지나요?',
    question: '선생님! CH₄, NH₃, H₂O 모두 입체수가 4개로 전자쌍이 4개씩 있는데, 왜 결합각은 CH₄(109.5°) > NH₃(107°) > H₂O(104.5°) 순서로 작아지는지 헷갈립니다. 시각적으로 어떻게 이해하면 좋을까요?',
    chapter: '3단원. 화학 결합과 분자의 세계',
    tags: ['VSEPR', '전자쌍반발', '결합각', '비공유전자쌍'],
    createdAt: '2026.08.13 19:40',
    aiVisualType: 'vsepr',
    aiVisualContext: {
      formula: 'CH₄ (109.5°) vs NH₃ (107°) vs H₂O (104.5°)',
      title: '비공유 전자쌍의 반발력과 결합각 압축 시뮬레이터',
      description: '비공유 전자쌍은 한쪽 원자핵에만 구속되어 공간을 더 넓게 차지하므로(풍선 효과), 이웃한 공유 전자쌍을 더 강하게 밀어내어 결합각이 줄어듭니다.'
    },
    aiAnswer: `좋은 질문입니다, 김화학 학생! 핵심은 **'비공유 전자쌍의 공간 점유율과 반발력 크기 차이'**에 있습니다.

1. **전자쌍의 구속 상태**:
   - **공유 전자쌍(Bonding Pair)**: 두 원자핵(중심원자와 결합원자) 사이에 묶여 있어 비교적 좁은 공간에 집중됩니다.
   - **비공유 전자쌍(Lone Pair)**: 중심 원자 1개의 원자핵에만 붙어 있으므로, 바깥쪽으로 전자 구름이 넓게 부풀어 오릅니다.

2. **반발력 크기 순서 (VSEPR 이론)**:
   - **[비공유 - 비공유] > [비공유 - 공유] > [공유 - 공유]**

3. **결합각 비교**:
   - **CH₄ (공유 4, 비공유 0)**: 모든 전자쌍이 동등하므로 완벽한 정사면체 각도 **109.5°**
   - **NH₃ (공유 3, 비공유 1)**: 비공유 1개가 3개의 공유결합을 강하게 밀어내어 **107°** (약 2.5° 감소)
   - **H₂O (공유 2, 비공유 2)**: 비공유 2개가 서로 밀고 공유결합 2개를 양쪽에서 더 강하게 눌러 **104.5°** (약 5° 감소)

오른쪽의 **[인터랙티브 VSEPR 시각화 시뮬레이터]**에서 분자를 직접 클릭하고 비공유 전자쌍의 반발을 직접 확인해 보세요!`,
    teacherAnswer: '장광익 쌤 코멘트: 아주 훌륭한 질문입니다! 수능 3단원 3점 단골 문항입니다. 비공유 전자쌍 수가 많을수록 결합각이 좁아진다는 규칙(109.5° → 107° → 104.5°)을 반드시 머릿속에 이미지로 각인해 두세요!',
    teacherAnsweredAt: '2026.08.13 20:05',
    likes: 18,
    likedUsers: ['teacher-jang', 'student-20415']
  },
  {
    id: 'qna-2',
    userId: 'student-20408',
    userName: '이유나',
    studentId: '20408',
    classNum: '2학년 4반',
    title: '0.1M HCl 50mL에 0.1M NaOH를 50mL 넣었을 때 왜 pH가 정확히 7이 되나요?',
    question: '중화 적정에서 강산과 강염기가 1:1 몰비로 반응하면 용액에 물과 NaCl만 남는데, NaCl은 가수분해를 안 해서 중성인 건가요? 그래프 곡선으로 확인해보고 싶어요.',
    chapter: '4단원. 역동적인 화학 반응',
    tags: ['중화적정', 'pH곡선', '당량점', '알짜이온반응'],
    createdAt: '2026.08.13 18:20',
    aiVisualType: 'titration',
    aiVisualContext: {
      formula: 'HCl + NaOH → NaCl + H₂O',
      title: '산-염기 중화 적정 pH 곡선 & 지시약 변색 실시간 시뮬레이터',
      description: '강산과 강염기의 반응에서는 당량점에서 [H⁺] = [OH⁻] = 1.0×10⁻⁷ M이 되어 25℃ 기준 정확히 pH 7의 급격한 수직 상승 구간(pH 점프)이 형성됩니다.'
    },
    aiAnswer: `정확하게 핵심을 짚었습니다, 이유나 학생!

1. **알짜 이온 반응**:
   H⁺(aq) + OH⁻(aq) → H₂O(l)
   - 0.1 M × 0.05 L = 0.005 mol의 H⁺와 OH⁻가 완전히 반응하여 물이 됩니다.

2. **구경꾼 이온의 비반응성**:
   - Na⁺는 강염기(NaOH)의 양이온, Cl⁻는 강산(HCl)의 음이온이므로 물과 반응(가수분해)하지 않습니다.
   - 따라서 25℃ 물의 자동 이온화 평형(Kw = 10⁻¹⁴)에 의해 [H⁺] = [OH⁻] = 1.0 × 10⁻⁷ M, 즉 **pH = 7**이 됩니다.

3. **적정 곡선의 특징**:
   - 당량점 부근에서는 미량(한 방울, 0.05mL)의 염기 추가만으로도 pH가 3에서 11로 급격히 수직 점프합니다.
   
오른쪽 **[중화 적정 시뮬레이터]**에서 뷰렛 손잡이를 조작해 pH 커브와 페놀프탈레인/BTB 색상 변화를 실험해 보세요!`,
    teacherAnswer: '장광익 쌤 코멘트: 맞습니다! 만약 아세트산(약산)과 수산화나트륨(강산)을 반응시키면 아세트산 이온의 가수분해로 인해 당량점 pH가 7보다 큰 약염기성(pH 8.8 부근)이 된다는 점도 2학기 중간고사 킬러 포인트니 함께 기억하세요!',
    teacherAnsweredAt: '2026.08.13 19:10',
    likes: 14,
    likedUsers: ['teacher-jang']
  },
  {
    id: 'qna-3',
    userId: 'student-20421',
    userName: '박준혁',
    studentId: '20421',
    classNum: '2학년 4반',
    title: '르샤틀리에 원리에서 부피를 반으로 줄이면(압력 2배) 평형이 어느 쪽으로 이동하나요?',
    question: '2NO₂(갈색) ⇄ N₂O₄(무색) 반응에서 주사기 피스톤을 눌러 부피를 절반으로 줄이면 순간적으로 색이 진해졌다가 다시 옅어진다고 배웠는데, 분자 수 감소 방향의 원리가 궁금합니다.',
    chapter: '4단원. 역동적인 화학 반응',
    tags: ['동적평형', '르샤틀리에', '압력변화', '기체평형'],
    createdAt: '2026.08.13 16:50',
    aiVisualType: 'equilibrium',
    aiVisualContext: {
      formula: '2NO₂(g, 갈색) ⇄ N₂O₄(g, 무색) + 열',
      title: '르샤틀리에 화학 평형 이동 & 기체 피스톤 압력/온도 탱크',
      description: '압력이 높아지면 계는 압력을 낮추기 위해 기체 분자 수가 감소하는 방향(2 mol → 1 mol, 정반응)으로 평형을 이동시킵니다.'
    },
    aiAnswer: `박준혁 학생, 아주 직관적인 좋은 질문입니다!

1. **압력 증가에 대한 계의 반응**:
   - 반응식: **2NO₂(g) [2몰, 적갈색] ⇄ N₂O₄(g) [1몰, 무색]**
   - 부피가 1/2로 줄면 순간적으로 기체 분자 밀도가 2배가 되어 모든 농도가 2배로 증가합니다.
   - 계는 증가한 압력을 다시 낮추기 위해 **'기체 분자 수가 더 적은 쪽(2몰 → 1몰, 정반응)'**으로 평형을 이동시킵니다.

2. **색상 변화 2단계**:
   - **순간 (피스톤 압축 직후)**: 부피가 줄어 NO₂ 농도가 순간 급증하므로 **더 짙은 갈색**이 됨.
   - **이후 (새로운 평형 도달)**: 정반응이 진행되어 NO₂가 무색의 N₂O₄로 변하므로 **다시 서서히 옅어짐** (단, 초기보다는 약간 진함).

오른쪽 **[화학 평형 시뮬레이터]**에서 압력 슬라이더와 온도 슬라이더를 조절하며 입자들의 이동을 직접 확인해 보세요!`,
    teacherAnswer: '장광익 쌤 코멘트: 이 현상은 주사기 실험으로 직접 보여줄 예정입니다! 부피 변화 직후의 ‘농도 변화(물리적 효과)’와 이후 ‘평형 이동(화학적 효과)’을 구분하는 것이 수능 빈출 포인트입니다.',
    teacherAnsweredAt: '2026.08.13 17:30',
    likes: 21,
    likedUsers: ['student-20412', 'student-20408']
  }
];

export const INITIAL_FEEDBACK_ITEMS: ClassFeedbackItem[] = [
  {
    id: 'fb-1',
    userId: 'student-20412',
    userName: '김화학',
    studentId: '20412',
    classNum: '2학년 4반',
    category: '실험희망',
    content: '선생님! 2학기 4단원 산화 환원 배울 때 다니엘 전지 실험이랑 은거울 반응(포도당 환원) 실험 꼭 해보고 싶습니다! 직접 은도금 거울 만들어보고 싶어요 🧪',
    likes: 27,
    likedUsers: ['student-20408', 'student-20421'],
    createdAt: '2026.08.13 18:30',
    teacherNote: '장광익 쌤: 좋습니다! 2학기 9주차 산화·환원 단원에서 은거울 반응 시험관 실험과 과일 전지/다니엘 전지 전압 측정 실험을 과학실 2실에서 진행하도록 준비하겠습니다!',
    isAddressed: true
  },
  {
    id: 'fb-2',
    userId: 'student-20405',
    userName: '최민서',
    studentId: '20405',
    classNum: '2학년 4반',
    category: '수업후기',
    content: '1학기 때는 몰 농도 계산이 너무 막막했는데 스마트 러닝 허브에서 시뮬레이터로 입자 보면서 공부하니까 직관적으로 이해돼서 화학 성적 많이 올랐습니다! 2학기도 열심히 할게요 ㅎㅎ',
    likes: 19,
    likedUsers: ['teacher-jang'],
    createdAt: '2026.08.13 17:15',
    teacherNote: '장광익 쌤: 민서 학생의 열정이 빛을 발했네요! 2학기 역동적인 화학 반응 단원도 3D 인터랙티브 툴로 즐겁게 정복해 봅시다.',
    isAddressed: true
  },
  {
    id: 'fb-3',
    userId: 'student-20419',
    userName: '박도현',
    studentId: '20419',
    classNum: '2학년 4반',
    category: '수업건의',
    content: '트레이닝 센터에 모의고사 타이머 풀이 모드가 생겨서 너무 좋습니다. 혹시 시험 끝나고 내가 틀린 문제만 모아서 볼 수 있는 오답노트 PDF 출력 기능도 생기면 수능 공부할 때 엄청 편할 것 같아요!',
    likes: 23,
    likedUsers: ['student-20412'],
    createdAt: '2026.08.13 15:40',
    teacherNote: '장광익 쌤: 좋은 제안입니다! AI 모의고사 채점 후 틀린 문제와 해설을 한눈에 복습할 수 있는 오답노트 저장 및 인쇄 모드를 트레이닝 센터에 반영해 두었습니다.',
    isAddressed: true
  }
];

