import React from 'react';
import * as Icons from 'lucide-react';
import { ArrowRight } from 'lucide-react';
import Section from '../common/Section';
import SectionHeader from '../common/SectionHeader';
import Button from '../common/Button';
import { coreServices } from '../../data/services';

const ICON_COLORS = [
  { bg: 'bg-primary-100', text: 'text-primary-600' },
  { bg: 'bg-accent-100',  text: 'text-accent-600' },
  { bg: 'bg-purple-100',  text: 'text-purple-600' },
  { bg: 'bg-success-100', text: 'text-success-600' },
];

const ServicesOverview: React.FC = () => (
  <Section background="light">
    <SectionHeader
      label="SERVICES"
      title="통합 고용 솔루션"
      subtitle="기업과 구직자 양측을 위한 핵심 서비스를 제공합니다"
    />

    <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
      {coreServices.map((s, idx) => {
        const Icon = (Icons as any)[s.icon] || Icons.Circle;
        const colors = ICON_COLORS[idx % ICON_COLORS.length];
        return (
          <div
            key={s.id}
            className="group bg-white rounded-2xl border border-gray-100/80 p-8 shadow-card hover:shadow-card-hover transition-all duration-300 hover:-translate-y-1"
          >
            <div className={`w-12 h-12 rounded-xl ${colors.bg} flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300`}>
              <Icon className={`w-6 h-6 ${colors.text}`} />
            </div>
            <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-primary-600 transition-colors">
              {s.title}
            </h3>
            <p className="text-[15px] text-gray-500 leading-relaxed">
              {s.description}
            </p>
          </div>
        );
      })}
    </div>

    <div className="mt-14 text-center">
      <Button as="link" to="/services" variant="secondary" size="lg">
        전체 서비스 보기
        <ArrowRight className="w-4 h-4" />
      </Button>
    </div>
  </Section>
);

export default ServicesOverview;
