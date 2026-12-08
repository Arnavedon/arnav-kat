import { ReactNode } from 'react';

export type Tone = 'violet' | 'blue' | 'green' | 'amber' | 'red' | 'neutral';

const tones: Record<Tone, string> = {
  violet: 'bg-electric-500/10 text-electric-300 border-electric-500/30',
  blue: 'bg-skyblue-500/10 text-skyblue-300 border-skyblue-500/30',
  green: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30',
  amber: 'bg-amber-500/10 text-amber-300 border-amber-500/30',
  red: 'bg-red-500/10 text-red-300 border-red-500/30',
  neutral: 'bg-white/[0.06] text-slate-300 border-white/10',
};

export default function Badge({
  tone = 'neutral',
  children,
  className = '',
}: {
  tone?: Tone;
  children: ReactNode;
  className?: string;
}) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${tones[tone]} ${className}`}
    >
      {children}
    </span>
  );
}
