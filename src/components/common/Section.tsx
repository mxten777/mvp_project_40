import React from 'react';

type SectionBg = 'white' | 'light' | 'brand' | 'dark';

interface SectionProps {
  children: React.ReactNode;
  id?: string;
  className?: string;
  background?: SectionBg;
}

const BG: Record<SectionBg, string> = {
  white: 'bg-white',
  light: 'bg-gradient-section',
  brand: 'bg-gradient-premium text-white',
  dark: 'bg-gradient-cta text-white',
};

const Section: React.FC<SectionProps> = ({
  children,
  id,
  className = '',
  background = 'white',
}) => (
  <section
    id={id}
    className={`py-24 md:py-32 ${BG[background]} ${className}`}
  >
    <div className="max-w-6xl mx-auto px-6 lg:px-8">{children}</div>
  </section>
);

export default Section;
