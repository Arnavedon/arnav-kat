export interface SkillRecommendation {
  name: string;
  why: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  hours: number;
  careers: string[];
  nextSteps: string[];
  relevance: number;
  matched: string[];
}

export const difficultyTone: Record<SkillRecommendation['difficulty'], 'green' | 'amber' | 'red'> = {
  Beginner: 'green',
  Intermediate: 'amber',
  Advanced: 'red',
};
