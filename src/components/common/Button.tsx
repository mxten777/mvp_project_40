import React from 'react';
import { Link } from 'react-router-dom';

type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'accent';
type ButtonSize = 'sm' | 'md' | 'lg';

interface ButtonBase {
  children: React.ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
  disabled?: boolean;
}

type AsButton = ButtonBase &
  Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, keyof ButtonBase> & {
    as?: 'button';
  };

type AsLink = ButtonBase & { as: 'link'; to: string };

type AsAnchor = ButtonBase &
  Omit<React.AnchorHTMLAttributes<HTMLAnchorElement>, keyof ButtonBase> & {
    as: 'a';
    href: string;
  };

type ButtonProps = AsButton | AsLink | AsAnchor;

const VARIANT: Record<ButtonVariant, string> = {
  primary:
    'bg-gradient-to-r from-primary-600 to-primary-500 text-white shadow-lg shadow-primary-500/25 hover:shadow-primary-500/40 hover:from-primary-500 hover:to-primary-400 active:from-primary-700 active:to-primary-600',
  secondary:
    'bg-white text-gray-800 border border-gray-200 shadow-sm hover:border-primary-300 hover:bg-primary-50 hover:text-primary-700',
  ghost:
    'text-gray-600 hover:text-primary-600 hover:bg-primary-50',
  accent:
    'bg-gradient-to-r from-accent-500 to-accent-400 text-white shadow-lg shadow-accent-500/25 hover:shadow-accent-500/40 hover:from-accent-400 hover:to-accent-300',
};

const SIZE: Record<ButtonSize, string> = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-5 py-2.5 text-[15px]',
  lg: 'px-8 py-4 text-[15px]',
};

const Button: React.FC<ButtonProps> = (props) => {
  const {
    children,
    variant = 'primary',
    size = 'md',
    fullWidth = false,
    className = '',
    disabled = false,
    ...rest
  } = props;

  const base = [
    'inline-flex items-center justify-center gap-2 font-semibold rounded-xl',
    'transition-all duration-200',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-400 focus-visible:ring-offset-2',
    'disabled:opacity-50 disabled:pointer-events-none',
    VARIANT[variant],
    SIZE[size],
    fullWidth ? 'w-full' : '',
    className,
  ]
    .filter(Boolean)
    .join(' ');

  if (props.as === 'link') {
    return (
      <Link to={props.to} className={base}>
        {children}
      </Link>
    );
  }

  if (props.as === 'a') {
    const { as: _, ...anchorProps } = rest as any;
    return (
      <a className={base} {...anchorProps}>
        {children}
      </a>
    );
  }

  const { as: _, ...btnProps } = rest as any;
  return (
    <button className={base} disabled={disabled} {...btnProps}>
      {children}
    </button>
  );
};

export default Button;
