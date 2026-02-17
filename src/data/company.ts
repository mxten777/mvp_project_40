import type { CompanyInfo, ValueProp, Principle } from '../types';

export const companyInfo: CompanyInfo = {
  name: '주식회사 인플러스',
  ceo: '김수홍',
  phone: '02-3452-4030',
  fax: '0504-058-8593',
  email: 'inplus378@in-plus.kr',
  registration: '596-81-00378',
  license: '제 2025-3220250-14-5-00005 호',
  address: '서울 강남구 역삼로 138 동광빌딩 3층 302호',
  slogan: '다름을 넘어, 함께',
};

export const values: ValueProp[] = [
  {
    title: '검증된 인재 매칭',
    description:
      '역량·적성 분석 기반의 정밀 매칭으로 채용 적합도를 높이고 조기 퇴사율을 줄입니다.',
    icon: 'Target',
    color: 'indigo',
  },
  {
    title: '전담 매니저 배치',
    description:
      '채용 후에도 전담 매니저가 현장에서 적응과 정착을 실시간으로 지원합니다.',
    icon: 'Users',
    color: 'amber',
  },
  {
    title: '원스톱 솔루션',
    description:
      '채용 컨설팅, 인재 추천, 직무 설계, 정착 관리까지 한 곳에서 해결합니다.',
    icon: 'Layers',
    color: 'emerald',
  },
];

export const greeting = {
  title: '대표 인사말',
  paragraphs: [
    '안녕하십니까. 주식회사 인플러스 대표 김수홍입니다.',
    '장애인 고용은 단순한 채용이 아니라, 한 사람의 삶과 조직의 문화를 함께 바꾸는 일입니다.',
    '인플러스는 채용 전 직무 분석부터, 매칭, 입사 후 정착, 그리고 장기적 성장까지 — 전담 매니저가 기업과 근로자 모두를 실시간으로 지원합니다.',
    '우리는 "도움"이 아닌 "협업"의 관점에서 장애인 고용을 바라봅니다.',
    '이 믿음으로, 장애인과 기업이 함께 성장하는 세상을 만들어 가겠습니다.',
  ],
  signature: {
    company: '주식회사 인플러스',
    name: '대표이사 김수홍',
  },
};

export const vision = {
  title: '비전',
  statement: '모두가 일할 수 있는 세상',
  description:
    '장애 유무와 관계없이 누구나 자신의 역량을 발휘하며 일할 수 있는 사회를 만듭니다.',
};

export const mission = {
  title: '미션',
  statement: '채용부터 성장까지, 신뢰의 파트너',
  description:
    '장애인 구직자와 기업을 연결하고, 채용 이후의 적응·성장까지 책임지는 통합 고용 플랫폼을 운영합니다.',
};

export const principles: Principle[] = [
  {
    title: '현장 중심',
    description:
      '데이터가 아닌 현장의 목소리에서 출발합니다.',
    icon: 'MapPin',
  },
  {
    title: '지속적 동행',
    description:
      '채용 이후에도 정착할 때까지 지원을 멈추지 않습니다.',
    icon: 'Handshake',
  },
  {
    title: '양방향 설계',
    description:
      '기업과 구직자 양측을 동시에 고려합니다.',
    icon: 'ArrowLeftRight',
  },
  {
    title: '투명한 소통',
    description:
      '모든 이해관계자가 같은 정보를 실시간으로 공유합니다.',
    icon: 'MessageCircle',
  },
];
