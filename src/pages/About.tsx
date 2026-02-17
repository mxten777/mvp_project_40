import React from 'react';
import { Target, TrendingUp } from 'lucide-react';
import * as Icons from 'lucide-react';
import PageHead from '../components/common/PageHead';
import Section from '../components/common/Section';
import SectionHeader from '../components/common/SectionHeader';
import Card from '../components/common/Card';
import {
  companyInfo,
  greeting,
  vision,
  mission,
  principles,
} from '../data/company';
import { timeline } from '../data/timeline';

const About: React.FC = () => (
  <>
    <PageHead
      title="회사소개"
      description="인플러스는 장애인과 기업을 연결하고 채용부터 성장까지 함께하는 통합 고용 플랫폼입니다."
    />

    {/* 페이지 헤더 */}
    <section className="relative pt-40 lg:pt-48 pb-20 overflow-hidden bg-gradient-to-b from-primary-950 via-primary-950/95 to-primary-900/90">
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary-600/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/3 w-64 h-64 bg-purple-500/10 rounded-full blur-3xl" />
      <div className="relative max-w-6xl mx-auto px-6 lg:px-8 text-center">
        <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-primary-300/70 mb-4">
          <span className="w-6 h-px bg-primary-400/50" />
          ABOUT US
        </span>
        <h1 className="text-display-xs md:text-display-sm font-bold text-white tracking-tight">
          회사소개
        </h1>
        <p className="mt-4 text-lg text-primary-200/70">
          &ldquo;{companyInfo.slogan}&rdquo;
        </p>
      </div>
    </section>

    {/* 대표 인사말 */}
    <Section>
      <div className="max-w-3xl mx-auto">
        <SectionHeader label="GREETING" title={greeting.title} />
        <div className="space-y-4">
          {greeting.paragraphs.map((p, i) => (
            <p
              key={i}
              className="text-base text-gray-600 leading-[1.8]"
            >
              {p}
            </p>
          ))}
        </div>
        <div className="text-right mt-10 space-y-0.5">
          <p className="text-sm text-gray-400">
            {greeting.signature.company}
          </p>
          <p className="text-base font-bold text-gray-900">
            {greeting.signature.name}
          </p>
        </div>
      </div>
    </Section>

    {/* 비전 & 미션 */}
    <Section background="light">
      <SectionHeader
        label="VISION & MISSION"
        title="우리가 나아가는 방향"
      />
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
        <Card hover padding="lg" accent>
          <div className="text-center">
            <div className="w-14 h-14 bg-primary-100 rounded-2xl flex items-center justify-center mx-auto mb-5">
              <Target className="w-7 h-7 text-primary-600" />
            </div>
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-primary-500 mb-2">
              {vision.title}
            </p>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              {vision.statement}
            </h3>
            <p className="text-[15px] text-gray-500 leading-relaxed">
              {vision.description}
            </p>
          </div>
        </Card>
        <Card hover padding="lg" accent>
          <div className="text-center">
            <div className="w-14 h-14 bg-accent-100 rounded-2xl flex items-center justify-center mx-auto mb-5">
              <TrendingUp className="w-7 h-7 text-accent-600" />
            </div>
            <p className="text-xs font-bold uppercase tracking-[0.12em] text-accent-500 mb-2">
              {mission.title}
            </p>
            <h3 className="text-xl font-bold text-gray-900 mb-3">
              {mission.statement}
            </h3>
            <p className="text-[15px] text-gray-500 leading-relaxed">
              {mission.description}
            </p>
          </div>
        </Card>
      </div>
    </Section>

    {/* 운영 원칙 */}
    <Section>
      <SectionHeader
        label="PRINCIPLES"
        title="운영 원칙"
        subtitle="인플러스의 모든 서비스를 관통하는 네 가지 기준"
      />
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
        {principles.map((p, idx) => {
          const Icon = (Icons as any)[p.icon] || Icons.Circle;
          const colors = [
            { bg: 'bg-primary-100', text: 'text-primary-600' },
            { bg: 'bg-accent-100', text: 'text-accent-600' },
            { bg: 'bg-success-100', text: 'text-success-600' },
            { bg: 'bg-purple-100', text: 'text-purple-600' },
          ];
          const c = colors[idx % colors.length];
          return (
            <div key={p.title} className="text-center group">
              <div className={`w-12 h-12 rounded-xl ${c.bg} flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300`}>
                <Icon className={`w-5 h-5 ${c.text}`} />
              </div>
              <h4 className="text-base font-bold text-gray-900 mb-1">
                {p.title}
              </h4>
              <p className="text-sm text-gray-500 leading-relaxed">
                {p.description}
              </p>
            </div>
          );
        })}
      </div>
    </Section>

    {/* 회사 개요 */}
    <Section background="light">
      <SectionHeader label="COMPANY INFO" title="회사 개요" />
      <div className="max-w-3xl mx-auto">
        <Card padding="lg">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-0">
            {[
              { label: '대표자', value: companyInfo.ceo },
              { label: '대표번호', value: companyInfo.phone },
              { label: 'FAX', value: companyInfo.fax },
              { label: '이메일', value: companyInfo.email },
              { label: '사업자등록번호', value: companyInfo.registration },
              { label: '신고번호', value: companyInfo.license },
              { label: '주소', value: companyInfo.address },
            ].map((item) => (
              <div
                key={item.label}
                className="flex gap-3 py-4 border-b border-gray-100 last:border-b-0"
              >
                <span className="text-sm text-gray-400 min-w-[90px] font-medium">
                  {item.label}
                </span>
                <span className="text-sm text-gray-900 font-medium">{item.value}</span>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </Section>

    {/* 연혁 */}
    <Section>
      <SectionHeader label="HISTORY" title="연혁" />
      <div className="max-w-xl mx-auto">
        {timeline.map((item) => (
          <div key={item.year} className="flex gap-6 mb-8 last:mb-0">
            <span className="text-lg font-bold text-gradient min-w-[56px]">
              {item.year}
            </span>
            <ul className="space-y-2">
              {item.events.map((e) => (
                <li
                  key={e}
                  className="flex items-start gap-2 text-[15px] text-gray-600 leading-relaxed"
                >
                  <span className="w-1.5 h-1.5 rounded-full bg-primary-400 mt-2 flex-shrink-0" />
                  {e}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </Section>
  </>
);

export default About;
