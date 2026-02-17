import React from 'react';
import PageHead from '../components/common/PageHead';
import Hero from '../components/home/Hero';
import ValueProposition from '../components/home/ValueProposition';
import ServicesOverview from '../components/home/ServicesOverview';
import Stats from '../components/home/Stats';
import Process from '../components/home/Process';
import FinalCTA from '../components/home/FinalCTA';

const Home: React.FC = () => (
  <>
    <PageHead
      title=""
      description="인플러스 — 장애인 채용부터 정착, 성장까지 기업과 구직자를 위한 통합 고용 솔루션. 전담 매니저의 실시간 지원."
      keywords="장애인 채용, 장애인 고용, 채용 컨설팅, 인재 매칭, 직무 설계"
    />
    <Hero />
    <ValueProposition />
    <ServicesOverview />
    <Stats />
    <Process />
    <FinalCTA />
  </>
);

export default Home;
