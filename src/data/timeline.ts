import type { TimelineItem, Stat, FAQItem, Notice } from '../types';

export const timeline: TimelineItem[] = [
  {
    year: '2025',
    events: [
      '㈜인플러스 법인 설립',
      '직업소개사업 등록 완료',
      '장애인 채용·정착 통합 플랫폼 정식 출시',
    ],
  },
  {
    year: '2024',
    events: [
      '장애인 고용 시장 조사 및 플랫폼 기획',
      '파일럿 프로그램 운영 (서울 강남 지역)',
      '기업·구직자 대상 사전 수요 조사 완료',
    ],
  },
];

export const stats: Stat[] = [
  { label: '누적 상담', value: '200', suffix: '+' },
  { label: '파트너 기업', value: '50', suffix: '+' },
  { label: '정착 지원율', value: '85', suffix: '%' },
  { label: '최초 응답', value: '24', suffix: 'h' },
];

export const faqItems: FAQItem[] = [
  {
    id: 1,
    category: '서비스 일반',
    question: '인플러스는 어떤 서비스를 제공하나요?',
    answer:
      '장애인 구직자에게는 맞춤형 일자리 매칭, 업무 적응 지원, 커리어 성장 프로그램을 제공하고, 기업에게는 채용 컨설팅, 인재 추천, 직무 설계 서비스를 제공합니다.',
  },
  {
    id: 2,
    category: '비용',
    question: '서비스 이용 비용은 얼마인가요?',
    answer:
      '구직자(장애인)는 모든 서비스를 무료로 이용하실 수 있습니다. 기업 고객의 경우 기본 상담은 무료이며, 맞춤형 서비스는 규모에 따라 개별 견적을 안내해 드립니다.',
  },
  {
    id: 3,
    category: '프로세스',
    question: '상담 신청 후 매칭까지 얼마나 걸리나요?',
    answer:
      '접수 후 1~3 영업일 내 1차 응답을 드립니다. 직무 분석과 인재 매칭까지 평균 2~4주가 소요됩니다.',
  },
  {
    id: 4,
    category: '프로세스',
    question: '채용 후 정착 지원은 어떻게 이루어지나요?',
    answer:
      '전담 매니저가 최소 3개월간 주 1회 방문 또는 화상 면담을 진행합니다. 월간 정착 리포트를 제공하며, 필요시 기간 연장이 가능합니다.',
  },
  {
    id: 5,
    category: '기업',
    question: '의무고용률 관련 컨설팅도 가능한가요?',
    answer:
      '네, 현재 이행 현황 진단부터 부담금 절감 전략 수립, 정부 고용장려금 신청 절차 안내까지 종합적으로 지원합니다.',
  },
  {
    id: 6,
    category: '기업',
    question: '어떤 직무에 장애인 인재를 배치할 수 있나요?',
    answer:
      '사무행정, IT, 디자인, 생산관리, 고객서비스 등 다양한 직무에 배치 가능합니다. 현장 방문을 통해 직무를 분석하고 제안해 드립니다.',
  },
  {
    id: 7,
    category: '구직자',
    question: '어떤 장애 유형이든 이용할 수 있나요?',
    answer:
      '지체, 시각, 청각, 지적, 자폐, 정신 장애 등 모든 유형의 구직자를 대상으로 맞춤형 매칭과 지원을 진행합니다.',
  },
  {
    id: 8,
    category: '구직자',
    question: '이력서 작성이나 면접 준비도 도와주나요?',
    answer:
      '네, 이력서·자기소개서 작성 코칭, 모의 면접 연습, 실제 면접 현장 동행까지 지원합니다.',
  },
];

export const notices: Notice[] = [
  {
    id: 1,
    title: '2025년 장애인 채용 지원 사업 안내',
    date: '2025.02.15',
    category: '공지',
  },
  {
    id: 2,
    title: '인플러스 홈페이지 리뉴얼 안내',
    date: '2025.02.10',
    category: '공지',
  },
  {
    id: 3,
    title: '기업 대상 무료 채용 컨설팅 접수 시작',
    date: '2025.02.01',
    category: '이벤트',
  },
  {
    id: 4,
    title: '개인정보 처리방침 제정 안내',
    date: '2025.01.20',
    category: '공지',
  },
];
