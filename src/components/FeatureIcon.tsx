import { Sparkles, Map, Briefcase, TrendingUp, BrainCircuit, GraduationCap, Rocket, Compass } from 'lucide-react';

const map: Record<string, typeof Sparkles> = {
  sparkles: Sparkles,
  map: Map,
  briefcase: Briefcase,
  trending: TrendingUp,
  brain: BrainCircuit,
  cap: GraduationCap,
  rocket: Rocket,
  compass: Compass,
};

export default function FeatureIcon({ name, size = 20, className = '' }: { name: string; size?: number; className?: string }) {
  const Icon = map[name] ?? Sparkles;
  return <Icon size={size} className={className} />;
}
