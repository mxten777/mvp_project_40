import React from 'react';
import { ArrowRight, ShieldCheck, Award, TrendingUp } from 'lucide-react';
import Button from '../common/Button';
import { stats } from '../../data/timeline';

const Hero: React.FC = () => (
  <section className="relative overflow-hidden bg-gradient-hero min-h-[90vh] flex items-center">
    {/* Decorative orbs */}
    <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary-600/20 rounded-full blur-3xl animate-pulse-slow" />
    <div className="absolute bottom-1/4 -right-32 w-80 h-80 bg-purple-500/15 rounded-full blur-3xl animate-pulse-slow" />
    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[600px] bg-hero-mesh opacity-60" />

    {/* Grid pattern overlay */}
    <div
      className="absolute inset-0 opacity-[0.03]"
      style={{
        backgroundImage:
          'linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)',
        backgroundSize: '60px 60px',
      }}
    />

    <div className="relative z-10 max-w-6xl mx-auto px-6 lg:px-8 pt-40 lg:pt-44 pb-20 lg:pb-24 w-full">
      {/* Trust badge */}
      <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/10 backdrop-blur-sm mb-8 animate-fade-in">
        <ShieldCheck className="w-4 h-4 text-accent-400" />
        <span className="text-sm text-primary-200 font-medium">
          직업소개사업 등록 인증 기관
        </span>
      </div>

      <div className="max-w-3xl">
        <h1 className="text-display-sm md:text-display font-bold tracking-tight leading-[1.08] animate-slide-up">
          <span className="text-white">장애인 채용의 시작부터</span>
          <br />
          <span className="bg-gradient-to-r from-primary-300 via-purple-300 to-accent-400 bg-clip-text text-transparent">
            정착까지, 함께합니다
          </span>
        </h1>

        <p className="mt-6 text-lg md:text-xl text-primary-200/80 leading-relaxed max-w-xl animate-slide-up" style={{ animationDelay: '0.1s' }}>
          전담 매니저와 함께하는 채용·정착·성장 통합 고용 솔루션.
          <br className="hidden md:block" />
          기업과 인재를 연결하고, 성장을 설계합니다.
        </p>

        <div className="mt-10 flex flex-col sm:flex-row gap-4 animate-slide-up" style={{ animationDelay: '0.2s' }}>
          <Button
            as="link"
            to="/contact"
            size="lg"
            className="bg-gradient-to-r from-white to-gray-100 !text-primary-900 shadow-xl shadow-white/10 hover:shadow-white/20 hover:from-gray-100 hover:to-white"
          >
            무료 상담 시작하기
            <ArrowRight className="w-4 h-4" />
          </Button>
          <Button
            as="link"
            to="/services"
            variant="ghost"
            size="lg"
            className="!text-primary-200 hover:!text-white hover:bg-white/10 border border-white/10"
          >
            서비스 알아보기
          </Button>
        </div>
      </div>

      {/* Hero stats */}
      <div className="mt-20 pt-10 border-t border-white/10 animate-fade-in" style={{ animationDelay: '0.4s' }}>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((s, idx) => {
            const icons = [Award, TrendingUp, ShieldCheck, Award];
            const Icon = icons[idx % icons.length];
            return (
              <div key={s.label} className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center flex-shrink-0">
                  <Icon className="w-5 h-5 text-primary-300" />
                </div>
                <div>
                  <div className="text-2xl font-bold text-white tracking-tight">
                    {s.value}
                    <span className="text-accent-400">{s.suffix}</span>
                  </div>
                  <div className="text-xs text-primary-300/60">{s.label}</div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  </section>
);

export default Hero;
