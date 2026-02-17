import type { Service, PainPoint, ProcessStep } from '../types';

export const services: Service[] = [
  {
    id: 'job-matching',
    title: '맞춤형 인재 매칭',
    description:
      '역량·적성·희망 조건을 종합 분석하여 구직자에게 최적의 일자리를 연결합니다.',
    icon: 'Users',
    target: 'individual',
    features: [
      '역량·적성 심층 진단',
      '희망 근무 조건 기반 매칭',
      '사전 직무 체험 연계',
      '면접 준비 코칭 및 동행',
    ],
  },
  {
    id: 'work-adaptation',
    title: '업무 적응 · 정착 지원',
    description:
      '입사 후 전담 매니저가 1:1로 배치되어 적응을 실시간 모니터링합니다.',
    icon: 'Heart',
    target: 'individual',
    features: [
      '전담 매니저 1:1 배치',
      '주간 적응 리포트',
      '커뮤니케이션 중재',
      '근무 환경 개선 의견 전달',
    ],
  },
  {
    id: 'career-growth',
    title: '커리어 성장 프로그램',
    description:
      '직무 역량 강화 교육, 자격증 취득 지원, 경력 개발 컨설팅을 제공합니다.',
    icon: 'TrendingUp',
    target: 'individual',
    features: [
      '직무별 역량 강화 교육',
      '자격증 취득 지원',
      '경력 전환 컨설팅',
      '멘토링 프로그램',
    ],
  },
  {
    id: 'recruiting-consulting',
    title: '채용 컨설팅',
    description:
      '의무고용률 충족 전략부터 채용 프로세스 설계, 정부 지원금 안내까지 제공합니다.',
    icon: 'Briefcase',
    target: 'company',
    features: [
      '의무고용 현황 진단',
      '채용 프로세스 설계',
      '고용장려금 안내',
      '법적 요건 컨설팅',
    ],
  },
  {
    id: 'talent-connection',
    title: '맞춤형 인재 추천',
    description:
      '직무 특성에 맞는 검증된 인재를 선별하여 추천합니다.',
    icon: 'Target',
    target: 'company',
    features: [
      '검증된 인재 풀 운영',
      '역량 기반 사전 스크리닝',
      '기업 문화 적합도 평가',
      '정착률 모니터링',
    ],
  },
  {
    id: 'job-design',
    title: '직무 설계 · 환경 개선',
    description:
      '장애 유형과 업무 환경을 동시에 분석하여 최적의 직무 배치를 설계합니다.',
    icon: 'Settings',
    target: 'company',
    features: [
      '현장 방문 직무 분석',
      '장애 유형별 직무 재설계',
      '보조공학기기 컨설팅',
      '팀 협업 구조 설계',
    ],
  },
];

/** 홈 페이지용 핵심 4개 서비스 */
export const coreServices = [
  services[0], // 인재 매칭
  services[3], // 채용 컨설팅
  services[1], // 정착 지원
  services[5], // 직무 설계
];

export const companyPains: PainPoint[] = [
  {
    title: '채용 후 높은 이직률',
    description: '적응 실패로 인한 조기 퇴사가 반복됩니다.',
    icon: 'UserMinus',
  },
  {
    title: '의무고용률 미달 부담',
    description: '적합한 인재를 찾기 어려워 부담금이 발생합니다.',
    icon: 'AlertTriangle',
  },
  {
    title: '직무 설계의 막막함',
    description: '어떤 직무에 어떤 인재를 배치할지 기준이 부족합니다.',
    icon: 'HelpCircle',
  },
];

export const individualPains: PainPoint[] = [
  {
    title: '일자리 정보 부족',
    description: '본인 역량에 맞는 일자리를 찾기 어렵습니다.',
    icon: 'Search',
  },
  {
    title: '입사 후 적응 어려움',
    description: '새로운 환경에서 도움을 요청할 곳이 없습니다.',
    icon: 'Frown',
  },
  {
    title: '성장 기회 부재',
    description: '체계적 역량 개발 지원이 없어 정체됩니다.',
    icon: 'TrendingDown',
  },
];

export const processSteps: ProcessStep[] = [
  {
    step: 1,
    title: '상담 · 니즈 진단',
    description: '기업/구직자의 현황과 요구사항을 파악합니다.',
    icon: 'ClipboardList',
  },
  {
    step: 2,
    title: '직무 분석 · 설계',
    description: '현장 방문을 통해 직무를 분석하고 설계합니다.',
    icon: 'Settings',
  },
  {
    step: 3,
    title: '인재 매칭 · 추천',
    description: '최적의 후보자를 선별하여 추천합니다.',
    icon: 'UserCheck',
  },
  {
    step: 4,
    title: '채용 · 온보딩',
    description: '면접 지원부터 입사 절차까지 함께합니다.',
    icon: 'Rocket',
  },
  {
    step: 5,
    title: '정착 · 사후관리',
    description: '최소 3개월간 적응을 모니터링합니다.',
    icon: 'ShieldCheck',
  },
];

export const serviceCategories = {
  individual: {
    title: '구직자(장애인) 대상',
    subtitle: '일자리 매칭부터 커리어 성장까지',
  },
  company: {
    title: '기업 대상',
    subtitle: '채용 컨설팅부터 인재 정착 관리까지',
  },
};
