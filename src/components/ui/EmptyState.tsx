import { ReactNode } from 'react';
import { Inbox, Lightbulb } from 'lucide-react';
import { Link } from 'react-router-dom';

export function EmptyState({
  icon,
  title,
  description,
  action,
}: {
  icon?: ReactNode;
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="flex flex-col items-center justify-center text-center px-6 py-12">
      <div className="w-14 h-14 rounded-2xl bg-gradient-primary-soft border border-electric-500/20 flex items-center justify-center text-electric-400 mb-4">
        {icon ?? <Inbox size={24} />}
      </div>
      <h4 className="font-display font-semibold text-white">{title}</h4>
      {description && <p className="text-sm text-slate-400 mt-1.5 max-w-sm">{description}</p>}
      {action && <div className="mt-5">{action}</div>}
    </div>
  );
}

export function DemoBanner({ children }: { children?: ReactNode }) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-amber-500/25 bg-amber-500/[0.07] px-4 py-3">
      <Lightbulb size={16} className="text-amber-400 shrink-0 mt-0.5" />
      <p className="text-sm text-amber-200/90">{children}</p>
    </div>
  );
}

export function DemoNoteLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link to={to} className="text-amber-300 underline underline-offset-2 hover:text-amber-200">
      {children}
    </Link>
  );
}

