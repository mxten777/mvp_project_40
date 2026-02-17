import React from 'react';

interface CardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  padding?: 'none' | 'sm' | 'md' | 'lg';
  accent?: boolean;
  glass?: boolean;
}

const PAD = { none: '', sm: 'p-5', md: 'p-7', lg: 'p-8' };

const Card: React.FC<CardProps> = ({
  children,
  className = '',
  hover = false,
  padding = 'md',
  accent = false,
  glass = false,
}) => (
  <div
    className={[
      glass
        ? 'glass rounded-2xl border border-white/20'
        : 'bg-white rounded-2xl border border-gray-100/80 shadow-card',
      PAD[padding],
      hover
        ? 'transition-all duration-300 hover:shadow-card-hover hover:-translate-y-1 hover:border-primary-200/50'
        : '',
      accent ? 'gradient-border' : '',
      className,
    ]
      .filter(Boolean)
      .join(' ')}
  >
    {children}
  </div>
);

export default Card;
