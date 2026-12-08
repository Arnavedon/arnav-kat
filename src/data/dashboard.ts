import { Tone } from '@/components/ui/Badge';

export const recommendedSkills: { name: string; reason: string; match: string; tone: Tone }[] = [
  {
    name: 'TypeScript Basics',
    reason: 'Natural next step after React — demanded in most junior job posts.',
    match: '92% match',
    tone: 'violet',
  },
  {
    name: 'Responsive Design',
    reason: 'You already know Flexbox; this rounds out your CSS toolkit.',
    match: '88% match',
    tone: 'blue',
  },
  {
    name: 'Freelance Client Skills',
    reason: 'Pairs with your portfolio goal of freelance & remote work.',
    match: '81% match',
    tone: 'green',
  },
];
