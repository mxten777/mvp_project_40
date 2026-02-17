import React from 'react';
import Section from '../common/Section';
import { stats } from '../../data/timeline';

const COLORS = [
  'from-primary-500 to-primary-400',
  'from-accent-500 to-accent-400',
  'from-success-500 to-success-400',
  'from-purple-500 to-purple-400',
];

const Stats: React.FC = () => (
  <Section background="brand">
    <div className="text-center mb-14">
      <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-primary-300/70 mb-4">
        <span className="w-6 h-px bg-primary-400/50" />
        TRACK RECORD
      </span>
      <h2 className="text-display-xs md:text-display-sm font-bold tracking-tight text-white">
        신뢰할 수 있는 파트너
      </h2>
    </div>

    <div className="grid grid-cols-2 md:grid-cols-4 gap-8 lg:gap-12">
      {stats.map((s, idx) => (
        <div key={s.label} className="text-center group">
          <div className="relative inline-block">
            <span className={`text-5xl md:text-6xl font-bold bg-gradient-to-r ${COLORS[idx]} bg-clip-text text-transparent tracking-tight`}>
              {s.value}
            </span>
            <span className="text-2xl md:text-3xl font-bold text-accent-400 ml-0.5">
              {s.suffix}
            </span>
          </div>
          <div className="mt-3 text-sm text-primary-200/70 font-medium">{s.label}</div>
        </div>
      ))}
    </div>

    <div className="mt-14 flex flex-wrap justify-center gap-x-3 gap-y-2">
      {['직업소개사업 등록 기관', '법인 설립 완료', '서울 강남 오피스 운영'].map(
        (text) => (
          <span
            key={text}
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-white/5 border border-white/10 text-xs text-primary-200/60 font-medium"
          >
            <span className="w-1 h-1 rounded-full bg-accent-400" />
            {text}
          </span>
        ),
      )}
    </div>
  </Section>
);

export default Stats;
