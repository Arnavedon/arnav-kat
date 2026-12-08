import { SkillRecommendation } from '../data/skills';

export interface AnalyzerInput {
  interests: string;
  level: string;
  careerGoals: string;
  hoursPerDay: number;
  learningStyle: string;
  existingSkills: string[];
}

/**
 * AI service layer. All AI features run in DEMO mode until a backend
 * AI provider (e.g. NVIDIA NIM via an edge function) is connected.
 * The real implementation will POST AnalyzerInput to the backend and
 * return ranked recommendations — the demo below is curated sample
 * data, clearly labeled as such in the UI.
 */

const DEMO_DELAY_MS = 1400;

export const aiService = {
  isLive: false, // flip to true once a real backend is connected

  async analyzeSkills(input: AnalyzerInput): Promise<SkillRecommendation[]> {
    if (!this.isLive) {
      await delay(DEMO_DELAY_MS);
      return demoResults(input);
    }
    // Future: return fetch('/api/analyze', { method: 'POST', body: ... })
    throw new Error('Live AI analysis not yet configured');
  },
};

function delay(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

function demoResults(input: AnalyzerInput): SkillRecommendation[] {
  const base = [
    {
      name: 'React & Component Design',
      why: `Your interest in ${input.interests.toLowerCase()} pairs perfectly with React — it is the most requested skill in junior frontend roles and fits your hands-on learning style.`,
      difficulty: 'Intermediate' as const,
      hours: 60,
      careers: ['Frontend Developer', 'UI Engineer', 'Freelance Web Developer'],
      nextSteps: [
        'Build a small multi-component app (todo or quiz)',
        'Learn props, state and lists with a free React course',
        'Publish the project to GitHub',
      ],
      relevance: 94,
      matched: ['building things for the web', 'creating apps', 'problem solving'],
    },
    {
      name: 'UI/UX Design with Figma',
      why: `You mentioned enjoying ${input.interests.toLowerCase()}. Figma is free for students and lets you practice design thinking without writing code — great for standing out in portfolios.`,
      difficulty: 'Beginner' as const,
      hours: 25,
      careers: ['UI Designer', 'Product Designer', 'Frontend Developer'],
      nextSteps: [
        'Recreate the screen of an app you admire',
        'Learn spacing, hierarchy and color basics',
        'Design 3 screens of your own project idea',
      ],
      relevance: 86,
      matched: ['design', 'creativity', 'visual thinking'],
    },
    {
      name: 'Python for Automation & Data',
      why: `Python is the friendliest first language for ${input.level.toLowerCase()} learners and opens doors to data, AI and automation roles — a strong complement to your ${input.careerGoals.toLowerCase()} ambitions.`,
      difficulty: 'Beginner' as const,
      hours: 40,
      careers: ['Data Analyst', 'Automation Engineer', 'AI/ML Engineer'],
      nextSteps: [
        'Automate one small daily task with a Python script',
        'Complete a beginner data-analysis mini project',
        'Explore one AI API with a simple script',
      ],
      relevance: 81,
      matched: ['analytical thinking', 'future-proof skills'],
    },
    {
      name: 'Git & Collaborative Workflow',
      why: `At your pace of ${input.hoursPerDay} hour(s) a day, you will build projects quickly — Git keeps that work safe and shows employers you can collaborate like a professional.`,
      difficulty: 'Beginner' as const,
      hours: 10,
      careers: ['Every software role', 'Open-source contributor'],
      nextSteps: [
        'Put your next project on GitHub from day one',
        'Learn branches with a simple cheat sheet',
        'Make one pull request to an open-source repo',
      ],
      relevance: 78,
      matched: ['professional habits', 'teamwork'],
    },
  ];

  return base.filter(
    (r) => !input.existingSkills.some((s) => s.toLowerCase() === r.name.toLowerCase().split(' ')[0].toLowerCase())
  );
}
