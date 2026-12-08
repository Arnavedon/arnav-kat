import { Link } from 'react-router-dom';
import { GraduationCap } from 'lucide-react';

export default function Logo({ size = 'md' }: { size?: 'md' | 'lg' }) {
  const iconSize = size === 'lg' ? 'w-10 h-10' : 'w-8 h-8';
  const icon = size === 'lg' ? 22 : 18;
  const text = size === 'lg' ? 'text-xl' : 'text-base';

  return (
    <Link to="/" className="flex items-center gap-2.5 group" aria-label="SkillBridge AI home">
      <span
        className={`${iconSize} rounded-xl bg-gradient-primary flex items-center justify-center text-white shadow-glow-sm transition-shadow group-hover:shadow-glow`}
      >
        <GraduationCap size={icon} strokeWidth={2.2} />
      </span>
      <span className={`font-display font-bold text-white tracking-tight ${text}`}>
        SkillBridge<span className="text-gradient"> AI</span>
      </span>
    </Link>
  );
}
