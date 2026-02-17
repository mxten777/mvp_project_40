import React, { useState } from 'react';
import { Phone, Mail, MessageSquare, ChevronDown } from 'lucide-react';
import PageHead from '../components/common/PageHead';
import Section from '../components/common/Section';
import SectionHeader from '../components/common/SectionHeader';
import Card from '../components/common/Card';
import Button from '../components/common/Button';
import { faqItems, notices } from '../data/timeline';

const CATS = ['전체', '서비스 일반', '비용', '프로세스', '기업', '구직자'];

const CHANNEL_COLORS = [
  { bg: 'bg-primary-100', text: 'text-primary-600' },
  { bg: 'bg-accent-100', text: 'text-accent-600' },
  { bg: 'bg-success-100', text: 'text-success-600' },
];

const Support: React.FC = () => {
  const [openId, setOpenId] = useState<number | null>(1);
  const [cat, setCat] = useState('전체');

  const filtered =
    cat === '전체' ? faqItems : faqItems.filter((f) => f.category === cat);

  return (
    <>
      <PageHead
        title="고객센터"
        description="인플러스 고객센터 — 자주 묻는 질문, 공지사항, 문의 안내."
      />

      {/* 헤더 */}
      <section className="relative pt-40 lg:pt-48 pb-20 overflow-hidden bg-gradient-to-b from-primary-950 via-primary-950/95 to-primary-900/90">
        <div className="absolute top-0 left-1/3 w-96 h-96 bg-success-500/10 rounded-full blur-3xl" />
        <div className="relative max-w-6xl mx-auto px-6 lg:px-8 text-center">
          <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-primary-300/70 mb-4">
            <span className="w-6 h-px bg-primary-400/50" />
            SUPPORT
          </span>
          <h1 className="text-display-xs md:text-display-sm font-bold text-white tracking-tight">
            고객센터
          </h1>
          <p className="mt-4 text-lg text-primary-200/70">
            궁금한 점은 언제든 편하게 문의해 주세요
          </p>
        </div>
      </section>

      {/* 채널 */}
      <Section>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              icon: Phone,
              title: '전화 상담',
              sub: '평일 09:00 – 18:00',
              action: '02-3452-4030',
              href: 'tel:02-3452-4030',
            },
            {
              icon: Mail,
              title: '이메일 문의',
              sub: '24시간 접수',
              action: 'inplus378@in-plus.kr',
              href: 'mailto:inplus378@in-plus.kr',
            },
            {
              icon: MessageSquare,
              title: '온라인 상담',
              sub: '영업일 24h 내 응답',
              action: '상담 신청 →',
              href: '/contact',
            },
          ].map((channel, idx) => {
            const Icon = channel.icon;
            const colors = CHANNEL_COLORS[idx];
            return (
              <Card key={channel.title} hover padding="lg" className="text-center">
                <div className={`w-14 h-14 rounded-2xl ${colors.bg} flex items-center justify-center mx-auto mb-5`}>
                  <Icon className={`w-6 h-6 ${colors.text}`} />
                </div>
                <h3 className="text-base font-bold text-gray-900 mb-1">
                  {channel.title}
                </h3>
                <p className="text-sm text-gray-400 mb-4">
                  {channel.sub}
                </p>
                {channel.href.startsWith('/') ? (
                  <Button
                    as="link"
                    to={channel.href}
                    variant="ghost"
                    size="sm"
                    className="!text-primary-600"
                  >
                    {channel.action}
                  </Button>
                ) : (
                  <a
                    href={channel.href}
                    className="text-[15px] font-bold text-primary-600 hover:text-primary-700 transition-colors"
                  >
                    {channel.action}
                  </a>
                )}
              </Card>
            );
          })}
        </div>
      </Section>

      {/* FAQ */}
      <Section background="light">
        <SectionHeader label="FAQ" title="자주 묻는 질문" />

        <div className="flex flex-wrap gap-2 justify-center mb-12">
          {CATS.map((c) => (
            <button
              key={c}
              onClick={() => setCat(c)}
              className={`px-4 py-2 rounded-xl text-sm font-semibold transition-all duration-200 ${
                cat === c
                  ? 'bg-gradient-to-r from-primary-600 to-primary-500 text-white shadow-lg shadow-primary-500/20'
                  : 'bg-white text-gray-500 border border-gray-200 hover:border-primary-300 hover:text-primary-600'
              }`}
            >
              {c}
            </button>
          ))}
        </div>

        <div className="max-w-3xl mx-auto space-y-3">
          {filtered.map((faq) => {
            const isOpen = openId === faq.id;
            return (
              <div
                key={faq.id}
                className={`bg-white rounded-2xl border overflow-hidden transition-all duration-200 ${
                  isOpen ? 'border-primary-200 shadow-card' : 'border-gray-100'
                }`}
              >
                <button
                  onClick={() => setOpenId(isOpen ? null : faq.id)}
                  className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-gray-50/50 transition-colors"
                  aria-expanded={isOpen}
                >
                  <span className="text-[15px] font-semibold text-gray-900 leading-snug">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-gray-400 flex-shrink-0 transition-transform duration-200 ${
                      isOpen ? 'rotate-180 text-primary-500' : ''
                    }`}
                  />
                </button>
                <div
                  className={`overflow-hidden transition-all duration-300 ${
                    isOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0'
                  }`}
                >
                  <div className="px-6 pb-5">
                    <p className="text-sm text-gray-500 leading-[1.8]">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </Section>

      {/* 공지 */}
      <Section>
        <SectionHeader label="NOTICE" title="공지사항" />
        <div className="max-w-3xl mx-auto">
          <Card padding="none">
            <div className="divide-y divide-gray-100">
              {notices.map((n) => (
                <div
                  key={n.id}
                  className="flex items-center gap-4 py-4 px-6 cursor-pointer hover:bg-primary-50/30 transition-colors"
                >
                  <span
                    className={`text-xs font-bold px-3 py-1 rounded-full flex-shrink-0 ${
                      n.category === '이벤트'
                        ? 'bg-accent-100 text-accent-700'
                        : 'bg-primary-50 text-primary-600'
                    }`}
                  >
                    {n.category}
                  </span>
                  <span className="text-sm text-gray-900 font-medium flex-grow">
                    {n.title}
                  </span>
                  <span className="text-xs text-gray-400 flex-shrink-0">
                    {n.date}
                  </span>
                </div>
              ))}
            </div>
          </Card>
        </div>
      </Section>

      {/* CTA */}
      <Section background="light">
        <div className="text-center max-w-xl mx-auto">
          <h2 className="text-display-xs font-bold text-gray-900 tracking-tight">
            찾으시는 답변이
            <br />
            <span className="text-gradient">없으신가요?</span>
          </h2>
          <p className="mt-5 text-lg text-gray-500">
            전문 상담사가 친절하게 답변해 드립니다.
          </p>
          <div className="mt-8">
            <Button as="link" to="/contact" size="lg">
              문의하기
            </Button>
          </div>
        </div>
      </Section>
    </>
  );
};

export default Support;
