import React from 'react';
import Section from '../common/Section';
import SectionHeader from '../common/SectionHeader';
import { processSteps } from '../../data/services';

const Process: React.FC = () => (
  <Section>
    <SectionHeader
      label="PROCESS"
      title="서비스 진행 과정"
      subtitle="상담부터 정착 관리까지 체계적으로 운영합니다"
    />

    {/* Desktop: horizontal */}
    <div className="hidden md:block">
      <div className="relative flex justify-between items-start">
        {/* Gradient connecting line */}
        <div className="absolute top-6 left-[10%] right-[10%] h-0.5 bg-gradient-to-r from-primary-200 via-accent-300 to-success-300 rounded-full" />

        {processSteps.map((step) => (
          <div key={step.step} className="relative flex flex-col items-center text-center w-1/5 group">
            <div className="relative z-10 w-12 h-12 rounded-full bg-gradient-to-br from-primary-600 to-primary-400 flex items-center justify-center text-white text-sm font-bold shadow-lg shadow-primary-500/20 group-hover:scale-110 group-hover:shadow-primary-500/40 transition-all duration-300">
              {String(step.step).padStart(2, '0')}
            </div>
            <h4 className="mt-5 text-[15px] font-bold text-gray-900 mb-1">
              {step.title}
            </h4>
            <p className="text-sm text-gray-500 leading-relaxed px-2 max-w-[180px]">
              {step.description}
            </p>
          </div>
        ))}
      </div>
    </div>

    {/* Mobile: vertical timeline */}
    <div className="md:hidden max-w-md mx-auto">
      {processSteps.map((step, idx) => (
        <div key={step.step} className="flex gap-5 group">
          <div className="flex flex-col items-center">
            <div className="w-10 h-10 rounded-full bg-gradient-to-br from-primary-600 to-primary-400 flex items-center justify-center text-white text-sm font-bold shadow-lg shadow-primary-500/20">
              {String(step.step).padStart(2, '0')}
            </div>
            {idx < processSteps.length - 1 && (
              <div className="w-0.5 flex-1 bg-gradient-to-b from-primary-300 to-primary-100 my-2" />
            )}
          </div>
          <div className={`pb-8 ${idx === processSteps.length - 1 ? 'pb-0' : ''}`}>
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
);

export default Process;
