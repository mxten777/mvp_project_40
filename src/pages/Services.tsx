import React from 'react';
import * as Icons from 'lucide-react';
import { Check, ArrowRight } from 'lucide-react';
import PageHead from '../components/common/PageHead';
import Section from '../components/common/Section';
import SectionHeader from '../components/common/SectionHeader';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import { services, serviceCategories, processSteps } from '../data/services';

const ICON_COLORS = [
  { bg: 'bg-primary-100', text: 'text-primary-600' },
  { bg: 'bg-accent-100', text: 'text-accent-600' },
  { bg: 'bg-purple-100', text: 'text-purple-600' },
  { bg: 'bg-success-100', text: 'text-success-600' },
  { bg: 'bg-rose-100', text: 'text-rose-600' },
  { bg: 'bg-cyan-100', text: 'text-cyan-600' },
];

const Services: React.FC = () => {
  const indiv = services.filter((s) => s.target === 'individual');
  const corp = services.filter((s) => s.target === 'company');

  const renderCard = (s: (typeof services)[0], idx: number) => {
    const Icon = (Icons as any)[s.icon] || Icons.Circle;
    const colors = ICON_COLORS[idx % ICON_COLORS.length];
    return (
      <Card key={s.id} hover padding="lg" className="flex flex-col h-full">
        <div className={`w-12 h-12 rounded-xl ${colors.bg} flex items-center justify-center mb-5`}>
          <Icon className={`w-6 h-6 ${colors.text}`} />
        </div>
        <h3 className="text-lg font-bold text-gray-900 mb-2">
          {s.title}
        </h3>
        <p className="text-[15px] text-gray-500 leading-relaxed mb-5 flex-grow">
          {s.description}
        </p>
        <ul className="space-y-2.5">
          {s.features.map((f) => (
            <li
              key={f}
              className="flex items-start gap-2 text-sm text-gray-500"
            >
              <Check className="w-4 h-4 text-success-500 mt-0.5 flex-shrink-0" />
              <span>{f}</span>
            </li>
          ))}
        </ul>
      </Card>
    );
  };

  return (
    <>
      <PageHead
        title="서비스"
        description="인플러스의 장애인 고용 통합 솔루션 — 구직자 맞춤 매칭, 정착 지원, 기업 채용 컨설팅, 직무 설계."
      />

      {/* 헤더 */}
      <section className="relative pt-40 lg:pt-48 pb-20 overflow-hidden bg-gradient-to-b from-primary-950 via-primary-950/95 to-primary-900/90">
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl" />
        <div className="absolute bottom-0 left-1/4 w-64 h-64 bg-primary-500/10 rounded-full blur-3xl" />
        <div className="relative max-w-6xl mx-auto px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-primary-300/70 mb-4">
            <span className="w-6 h-px bg-primary-400/50" />
            SERVICES
          </span>
          <h1 className="text-display-xs md:text-display-sm font-bold text-white tracking-tight">
            서비스
          </h1>
          <p className="mt-4 text-lg text-primary-200/70 max-w-xl mx-auto">
            채용 전 단계부터 정착 이후까지, 구직자와 기업 양측을 위한 통합 솔루션
          </p>
        </div>
      </section>

      {/* 구직자 서비스 */}
      <Section>
        <SectionHeader
          label="FOR JOB SEEKERS"
          title={serviceCategories.individual.title}
          subtitle={serviceCategories.individual.subtitle}
          align="left"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {indiv.map((s, i) => renderCard(s, i))}
        </div>
      </Section>

      {/* 기업 서비스 */}
      <Section background="light">
        <SectionHeader
          label="FOR COMPANIES"
          title={serviceCategories.company.title}
          subtitle={serviceCategories.company.subtitle}
          align="left"
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {corp.map((s, i) => renderCard(s, i + 3))}
        </div>
      </Section>

      {/* 프로세스 */}
      <Section>
        <SectionHeader
          label="WORKFLOW"
          title="서비스 진행 프로세스"
          subtitle="상담부터 정착 관리까지 5단계로 운영합니다"
        />
        <div className="max-w-3xl mx-auto">
          {processSteps.map((step, idx) => (
            <div key={step.step} className="flex gap-6 group">
              <div className="flex flex-col items-center">
                <div className="w-11 h-11 rounded-full bg-gradient-to-br from-primary-600 to-primary-400 flex items-center justify-center text-white text-sm font-bold shadow-lg shadow-primary-500/20 group-hover:scale-110 transition-transform duration-200">
                  {String(step.step).padStart(2, '0')}
                </div>
                {idx < processSteps.length - 1 && (
                  <div className="w-0.5 flex-1 bg-gradient-to-b from-primary-300 to-primary-100 my-2" />
                )}
              </div>
              <div className="pb-10">
                <h4 className="text-base font-bold text-gray-900 mb-1">
                  {step.title}
                </h4>
                <p className="text-[15px] text-gray-500 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </Section>

      {/* CTA */}
      <Section background="light">
        <div className="text-center max-w-xl mx-auto">
          <h2 className="text-display-xs font-bold text-gray-900 tracking-tight">
            우리 기업에 맞는 서비스가
            <br />
            <span className="text-gradient">궁금하신가요?</span>
          </h2>
          <p className="mt-5 text-lg text-gray-500">
            전문 매니저가 맞춤 솔루션을 제안해 드립니다.
          </p>
          <div className="mt-8">
            <Button as="link" to="/contact" size="lg">
              무료 상담 신청
              <ArrowRight className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
};

export default Services;
