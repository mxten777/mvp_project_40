import React from 'react';
import { ArrowRight, Phone } from 'lucide-react';
import Button from '../common/Button';

const FinalCTA: React.FC = () => (
  <section className="relative py-24 md:py-32 overflow-hidden">
    {/* Gradient background */}
    <div className="absolute inset-0 bg-gradient-to-br from-primary-950 via-primary-900 to-purple-900" />

    {/* Decorative elements */}
    <div className="absolute top-0 right-0 w-96 h-96 bg-accent-500/10 rounded-full blur-3xl" />
    <div className="absolute bottom-0 left-0 w-80 h-80 bg-primary-500/10 rounded-full blur-3xl" />

    {/* Grid overlay */}
    <div
      className="absolute inset-0 opacity-[0.03]"
      style={{
        backgroundImage:
          'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
        backgroundSize: '40px 40px',
      }}
    />

    <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8 text-center">
      <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 border border-white/10 text-xs font-bold text-accent-400 uppercase tracking-[0.12em] mb-6">
        <span className="w-1.5 h-1.5 rounded-full bg-accent-400 animate-pulse" />
        지금 바로 시작하세요
      </span>

      <h2 className="text-display-xs md:text-display-sm font-bold text-white tracking-tight max-w-2xl mx-auto">
        채용에 대해 고민이
        <br />
        <span className="bg-gradient-to-r from-primary-300 via-purple-300 to-accent-400 bg-clip-text text-transparent">
          있으신가요?
        </span>
      </h2>

      <p className="mt-5 text-lg text-primary-200/70 max-w-xl mx-auto">
        인플러스 전문가에게 무료로 상담받으세요.
        <br className="hidden sm:block" />
        영업일 기준 24시간 내 응답해 드립니다.
      </p>

      <div className="mt-10 flex flex-col sm:flex-row gap-4 justify-center">
        <Button
          as="link"
          to="/contact"
          size="lg"
          className="bg-gradient-to-r from-white to-gray-100 !text-primary-900 shadow-xl shadow-white/10 hover:shadow-white/20 hover:from-gray-100 hover:to-white"
        >
          상담 신청하기
          <ArrowRight className="w-4 h-4" />
        </Button>
        <Button
          as="a"
          href="tel:02-3452-4030"
          variant="ghost"
          size="lg"
          className="!text-primary-200 hover:!text-white hover:bg-white/10 border border-white/10"
        >
          <Phone className="w-4 h-4" />
          02-3452-4030
        </Button>
      </div>
    </div>
  </section>
);

export default FinalCTA;
