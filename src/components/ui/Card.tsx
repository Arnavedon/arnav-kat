import { ReactNode } from 'react';

interface CardProps {
  children: ReactNode;
  className?: string;
  hover?: boolean;
}

export default function Card({ children, className = '', hover = false }: CardProps) {
  return (
    <div
      className={`bg-midnight-100 border border-white/[0.06] rounded-2xl shadow-card ${
        hover
          ? 'transition-all duration-300 hover:border-electric-500/30 hover:shadow-card-hover hover:-translate-y-0.5'
          : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}

export function CardHeader({
  title,
  subtitle,
  icon,
  action,
}: {
  title: string;
  subtitle?: string;
  icon?: ReactNode;
  action?: ReactNode;
}) {
  return (
    <div className="flex items-start justify-between gap-4 p-5 sm:p-6 border-b border-white/[0.06]">
      <div className="flex items-start gap-3">
        {icon && (
          <div className="shrink-0 w-9 h-9 rounded-lg bg-gradient-primary-soft border border-electric-500/20 flex items-center justify-center text-electric-400">
            {icon}
          </div>
        )}
        <div>
          <h3 className="font-display font-semibold text-white leading-tight">{title}</h3>
          {subtitle && <p className="text-sm text-slate-400 mt-0.5">{subtitle}</p>}
        </div>
      </div>
      {action}
    </div>
  );
}
