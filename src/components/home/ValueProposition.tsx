import React from 'react';
import * as Icons from 'lucide-react';
import Section from '../common/Section';
import SectionHeader from '../common/SectionHeader';
import { values } from '../../data/company';

const COLOR_MAP: Record<string, { bg: string; icon: string; border: string }> = {
  indigo:  { bg: 'bg-primary-50',    icon: 'text-primary-600', border: 'border-l-primary-500' },
  amber:   { bg: 'bg-accent-50',     icon: 'text-accent-600',  border: 'border-l-accent-500' },
  emerald: { bg: 'bg-success-50',    icon: 'text-success-600', border: 'border-l-success-500' },
};

const ValueProposition: React.FC = () => (
  <Section>
    <SectionHeader
      label="WHY INPLUS"
      title="왜 인플러스인가"
      subtitle="채용부터 정착까지, 결과로 증명하는 세 가지 차별점"
    />

    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
      {values.map((v) => {
        const Icon = (Icons as any)[v.icon] || Icons.Circle;
        const colors = COLOR_MAP[v.color || 'indigo'];
        return (
          <div
            key={v.title}
            className={`relative bg-white rounded-2xl border border-gray-100 border-l-4 ${colors.border} p-8 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1`}
          >
            <div className={`w-12 h-12 rounded-xl ${colors.bg} flex items-center justify-center mb-5`}>
              <Icon className={`w-6 h-6 ${colors.icon}`} />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2">
              {v.title}
            </h3>
            <p className="text-[15px] text-gray-500 leading-relaxed">
              {v.description}
            </p>
          </div>
        );
      })}
    </div>
  </Section>
);

export default ValueProposition;
