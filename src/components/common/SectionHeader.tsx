import React from 'react';

interface SectionHeaderProps {
  label?: string;
  title: string;
  subtitle?: string;
  align?: 'left' | 'center';
  dark?: boolean;
  gradient?: boolean;
}

const SectionHeader: React.FC<SectionHeaderProps> = ({
  label,
  title,
  subtitle,
  align = 'center',
  dark = false,
  gradient = false,
}) => {
  const alignment = align === 'center' ? 'text-center mx-auto' : 'text-left';
  const titleColor = dark
    ? 'text-white'
    : gradient
    ? 'text-gradient'
    : 'text-gray-900';
  const subtitleColor = dark ? 'text-gray-400' : 'text-gray-500';

  return (
    <div className={`max-w-2xl mb-16 ${alignment}`}>
      {label && (
        <span className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.15em] text-primary-500 mb-4">
          <span className="w-6 h-px bg-primary-400" />
          {label}
        </span>
      )}
      <h2
        className={`text-display-xs md:text-display-sm font-bold tracking-tight leading-tight ${titleColor}`}
      >
        {title}
      </h2>
      {subtitle && (
        <p className={`mt-5 text-lg leading-relaxed ${subtitleColor}`}>
          {subtitle}
        </p>
      )}
    </div>
  );
};

export default SectionHeader;
