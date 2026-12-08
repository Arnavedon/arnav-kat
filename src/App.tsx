import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ButtonHTMLAttributes,
  type InputHTMLAttributes,
  type ReactNode,
  type SelectHTMLAttributes,
  type TextareaHTMLAttributes,
} from 'react';
import {
  BrowserRouter,
  Link,
  NavLink,
  Outlet,
  Route,
  Routes,
  useLocation,
  useNavigate,
} from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  BookOpen,
  BrainCircuit,
  Briefcase,
  Calendar,
  CheckCircle2,
  ChevronRight,
  Circle,
  ClipboardCheck,
  Clock,
  Compass,
  Download,
  ExternalLink,
  Eye,
  Flame,
  Flag,
  FolderKanban,
  Github,
  Globe,
  GraduationCap,
  Hammer,
  Inbox,
  Info,
  LayoutDashboard,
  Lightbulb,
  Linkedin,
  ListChecks,
  Mail,
  Map,
  MapPin,
  Menu,
  Pencil,
  Play,
  Plus,
  Rocket,
  RotateCcw,
  Settings as SettingsIcon,
  Sparkles,
  Target,
  Trash2,
  TrendingUp,
  Trophy,
  User,
  X,
  Zap,
} from 'lucide-react';

/* =========================================================================
   Hooks
========================================================================= */

function useLocalStorage<T>(key: string, initialValue: T) {
  const [value, setValue] = useState<T>(() => {
    try {
      const stored = window.localStorage.getItem(key);
      return stored ? (JSON.parse(stored) as T) : initialValue;
    } catch {
      return initialValue;
    }
  });

  useEffect(() => {
    try {
      window.localStorage.setItem(key, JSON.stringify(value));
    } catch {
      // storage unavailable (private mode / quota) — state still works in memory
    }
  }, [key, value]);

  return [value, setValue] as const;
}

/* =============================================================
   Data & types
============================================================= */

type Tone = 'violet' | 'blue' | 'green' | 'amber' | 'red' | 'neutral';

interface SkillRecommendation {
  name: string;
  why: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  hours: number;
  careers: string[];
  nextSteps: string[];
  relevance: number;
}

const difficultyTone: Record<SkillRecommendation['difficulty'], Tone> = {
  Beginner: 'green',
  Intermediate: 'amber',
  Advanced: 'red',
};

interface Project {
  id: string;
  title: string;
  description: string;
  skills: string[];
  link: string;
  status: 'In Progress' | 'Completed';
}

interface Profile {
  name: string;
  headline: string;
  email: string;
  location: string;
  about: string;
  skills: string[];
  education: string;
  experience: string;
  github: string;
  linkedin: string;
  website: string;
}

interface RoadmapTask {
  id: string;
  title: string;
  type: 'Learn' | 'Practice' | 'Project' | 'Review';
  done: boolean;
}

interface RoadmapWeek {
  id: string;
  week: number;
  title: string;
  goal: string;
  tasks: RoadmapTask[];
}

interface ProfileState {
  name: string;
  goal: string;
  level: string;
  hoursPerDay: number;
  activeSkill: string;
  weeklyActivity: number[];
  skillProgress: { name: string; progress: number }[];
  projects: Project[];
}

const defaultProfile: Profile = {
  name: 'Amara Chen',
  headline: 'Aspiring Frontend Developer & UI Designer',
  email: 'amara.chen@example.com',
  location: 'Singapore',
  about:
    'Second-year computer science student passionate about building clean, human-centered web experiences. I love turning ideas into polished interfaces and learning modern tools along the way.',
  skills: ['HTML & CSS', 'JavaScript', 'React', 'Figma', 'Git', 'Tailwind CSS'],
  education: 'BSc Computer Science — National University of Singapore (2024–2027)',
  experience: 'Frontend Intern, TinyLabs (Summer 2025) — Built reusable UI components for a startup dashboard.',
  github: 'https://github.com/amarachen',
  linkedin: 'https://linkedin.com/in/amarachen',
  website: 'https://amarachen.dev',
};

const defaultState: ProfileState = {
  name: 'Amara Chen',
  goal: 'Become a job-ready Frontend Developer',
  level: 'Beginner',
  hoursPerDay: 2,
  activeSkill: 'Frontend Web Development',
  weeklyActivity: [45, 80, 30, 95, 60, 20, 70],
  skillProgress: [
    { name: 'React & Component Design', progress: 64 },
    { name: 'JavaScript Fundamentals', progress: 82 },
    { name: 'UI Design with Figma', progress: 45 },
    { name: 'Git & Collaboration', progress: 58 },
  ],
  projects: [
    {
      id: 'p1',
      title: 'Study Buddy Finder',
      description:
        'A web app that matches students with compatible study partners based on courses and availability. Built with React and a mock matching algorithm.',
      skills: ['React', 'Tailwind CSS', 'JavaScript'],
      link: 'https://github.com/amarachen/study-buddy',
      status: 'Completed',
    },
    {
      id: 'p2',
      title: 'Campus Events Dashboard',
      description:
        'A responsive dashboard aggregating campus events with filtering and calendar view. Currently adding dark mode and saved filters.',
      skills: ['React', 'Figma', 'CSS'],
      link: '',
      status: 'In Progress',
    },
  ],
};

function createDefaultRoadmap(): RoadmapWeek[] {
  return [
    {
      id: 'w1',
      week: 1,
      title: 'HTML & CSS Foundations',
      goal: 'Build a personal profile page from scratch using semantic HTML and modern CSS.',
      tasks: [
        { id: 't1', title: 'Complete the HTML semantic structure tutorial', type: 'Learn', done: true },
        { id: 't2', title: 'Practice Flexbox with 3 layout challenges', type: 'Practice', done: true },
        { id: 't3', title: 'Build your own profile card page', type: 'Project', done: true },
      ],
    },
    {
      id: 'w2',
      week: 2,
      title: 'JavaScript Essentials',
      goal: 'Understand variables, functions, arrays and DOM manipulation well enough to build an interactive quiz.',
      tasks: [
        { id: 't4', title: 'Learn functions, arrays and objects', type: 'Learn', done: true },
        { id: 't5', title: 'Build a tip calculator', type: 'Practice', done: true },
        { id: 't6', title: 'Build an interactive quiz app', type: 'Project', done: true },
        { id: 't7', title: 'Review: refactor quiz with cleaner functions', type: 'Review', done: false },
      ],
    },
    {
      id: 'w3',
      week: 3,
      title: 'React Fundamentals',
      goal: 'Create your first React app with components, props and state.',
      tasks: [
        { id: 't8', title: 'Learn components, props and state', type: 'Learn', done: true },
        { id: 't9', title: 'Rebuild the quiz app in React', type: 'Practice', done: true },
        { id: 't10', title: 'Start the Study Buddy Finder project', type: 'Project', done: true },
      ],
    },
    {
      id: 'w4',
      week: 4,
      title: 'APIs & Data Fetching',
      goal: 'Fetch real data from an API and handle loading and error states.',
      tasks: [
        { id: 't11', title: 'Learn fetch, promises and async/await', type: 'Learn', done: false },
        { id: 't12', title: 'Build a weather widget using a public API', type: 'Practice', done: false },
        { id: 't13', title: 'Add search & filtering to Campus Events Dashboard', type: 'Project', done: false },
      ],
    },
    {
      id: 'w5',
      week: 5,
      title: 'Polish & Portfolio',
      goal: 'Ship a portfolio-quality project and write about what you learned.',
      tasks: [
        { id: 't14', title: 'Add responsive design & dark mode', type: 'Learn', done: false },
        { id: 't15', title: 'Deploy a project publicly', type: 'Project', done: false },
        { id: 't16', title: 'Write a short project case study', type: 'Review', done: false },
      ],
    },
  ];
}

function generateRoadmap(skill: string, weeks: number): RoadmapWeek[] {
  const phases = [
    'Foundations',
    'Core Concepts',
    'Guided Practice',
    'Mini Project',
    'Advanced Topics',
    'Real-World Project',
    'Portfolio Polish',
    'Interview Prep',
  ];
  return Array.from({ length: weeks }, (_, i) => {
    const phase = phases[Math.min(i, phases.length - 1)];
    const tasks: RoadmapTask[] = [
      { id: `t${i + 1}-1`, title: `Study ${skill}: ${phase} essentials`, type: 'Learn', done: false },
      { id: `t${i + 1}-2`, title: `Complete 2 hands-on exercises on ${phase.toLowerCase()}`, type: 'Practice', done: false },
    ];
    if ((i + 1) % 3 === 0 || i === weeks - 1) {
      tasks.push({ id: `t${i + 1}-3`, title: `Project milestone: apply ${phase.toLowerCase()} in a small build`, type: 'Project', done: false });
    }
    if (i === weeks - 1) {
      tasks.push({ id: `t${i + 1}-4`, title: 'Write a short reflection and update your portfolio', type: 'Review', done: false });
    }
    return {
      id: `w${i + 1}`,
      week: i + 1,
      title: `${skill}: ${phase}`,
      goal: `Make measurable progress on ${phase.toLowerCase()} of ${skill}.`,
      tasks,
    };
  });
}

function useAppData() {
  const [profileState, setProfileState] = useLocalStorage<ProfileState>('sb:profile-state', defaultState);
  const [portfolioProfile, setPortfolioProfile] = useLocalStorage<Profile>('sb:portfolio-profile', defaultProfile);
  const [roadmap, setRoadmap] = useLocalStorage('sb:roadmap', createDefaultRoadmap());

  const toggleTask = (weekId: string, taskId: string) => {
    setRoadmap((prev) =>
      prev.map((week) =>
        week.id !== weekId
          ? week
          : {
              ...week,
              tasks: week.tasks.map((t) => (t.id === taskId ? { ...t, done: !t.done } : t)),
            }
      )
    );
  };

  const roadmapProgress = (() => {
    const all = roadmap.flatMap((w) => w.tasks);
    if (!all.length) return 0;
    return (all.filter((t) => t.done).length / all.length) * 100;
  })();

  return {
    profileState,
    setProfileState,
    portfolioProfile,
    setPortfolioProfile,
    roadmap,
    setRoadmap,
    toggleTask,
    roadmapProgress,
  };
}

/* =============================================================
   AI service layer (demo mode until a real backend is connected)
============================================================= */

interface AnalyzerInput {
  interests: string;
  level: string;
  careerGoals: string;
  hoursPerDay: number;
  learningStyle: string;
  existingSkills: string[];
}

const aiService = {
  isLive: false, // flip to true once a real backend AI provider is connected

  async analyzeSkills(input: AnalyzerInput): Promise<SkillRecommendation[]> {
    if (!this.isLive) {
      await new Promise((r) => setTimeout(r, 1400));
      return demoResults(input);
    }
    // Future: return fetch('/api/analyze', { method: 'POST', body: ... })
    throw new Error('Live AI analysis not yet configured');
  },
};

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
    },
  ];

  return base.filter(
    (r) => !input.existingSkills.some((s) => s.toLowerCase() === r.name.toLowerCase().split(' ')[0].toLowerCase())
  );
}

const landingFeatures = [
  {
    icon: 'sparkles',
    title: 'AI Skill Analyzer',
    description:
      'Answer a few questions about your interests and goals, and get personalized skill recommendations with clear reasons why each one fits you.',
  },
  {
    icon: 'map',
    title: 'Personalized Learning Roadmap',
    description:
      'Turn a chosen skill into a week-by-week plan with daily tasks and project milestones, paced to the time you actually have.',
  },
  {
    icon: 'briefcase',
    title: 'AI Portfolio Generator',
    description:
      'Build a professional portfolio in minutes — add projects, skills and education, preview it live, and export a polished page.',
  },
  {
    icon: 'trending',
    title: 'Progress Tracking',
    description:
      'Watch your skills grow with visual progress tracking, weekly activity insights, and milestones that keep you motivated.',
  },
] as const;

const landingSteps = [
  {
    number: '01',
    title: 'Discover yourself',
    description:
      'Tell the analyzer about your interests, current level and available time. Get skill recommendations matched to your goals.',
  },
  {
    number: '02',
    title: 'Learn strategically',
    description:
      'Pick a skill and get a personalized roadmap: weekly milestones, daily tasks and projects — not endless tutorials.',
  },
  {
    number: '03',
    title: 'Showcase your abilities',
    description:
      'Turn finished projects into a professional portfolio you can share with recruiters, clients and scholarship committees.',
  },
] as const;

const landingBenefits = [
  'Stop guessing which skills matter — get data-informed recommendations',
  'Learn with a plan built around your schedule, not someone else’s',
  'Finish real projects instead of collecting unfinished tutorials',
  'Graduate with a portfolio, not just a certificate',
  'Build habits with weekly milestones and visible progress',
  'Prepare for freelancing and remote work from day one',
] as const;

const recommendedSkills: { name: string; reason: string; match: string; tone: Tone }[] = [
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

/* =============================================================
   Reusable UI
============================================================= */

const toneClasses: Record<Tone, string> = {
  violet: 'bg-electric-500/10 text-electric-300 border-electric-500/30',
  blue: 'bg-skyblue-500/10 text-skyblue-300 border-skyblue-500/30',
  green: 'bg-emerald-500/10 text-emerald-300 border-emerald-500/30',
  amber: 'bg-amber-500/10 text-amber-300 border-amber-500/30',
  red: 'bg-red-500/10 text-red-300 border-red-500/30',
  neutral: 'bg-white/[0.06] text-slate-300 border-white/10',
};

function Badge({ tone = 'neutral', children, className = '' }: { tone?: Tone; children: ReactNode; className?: string }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border ${toneClasses[tone]} ${className}`}
    >
      {children}
    </span>
  );
}

type BtnVariant = 'primary' | 'secondary' | 'ghost' | 'danger';
type BtnSize = 'sm' | 'md' | 'lg';

const btnVariants: Record<BtnVariant, string> = {
  primary:
    'bg-gradient-primary text-white font-semibold shadow-glow-sm hover:shadow-glow hover:brightness-110 focus-visible:ring-electric-400',
  secondary:
    'bg-white/[0.06] text-slate-100 border border-white/10 hover:bg-white/[0.1] hover:border-white/20 focus-visible:ring-slate-400',
  ghost: 'bg-transparent text-slate-300 hover:text-white hover:bg-white/[0.06] focus-visible:ring-slate-400',
  danger: 'bg-red-500/10 text-red-300 border border-red-500/30 hover:bg-red-500/20 focus-visible:ring-red-400',
};

const btnSizes: Record<BtnSize, string> = {
  sm: 'px-3.5 py-2 text-sm rounded-lg gap-1.5',
  md: 'px-5 py-2.5 text-sm rounded-xl gap-2',
  lg: 'px-7 py-3.5 text-base rounded-xl gap-2.5',
};

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: BtnVariant;
  size?: BtnSize;
  loading?: boolean;
  children: ReactNode;
}

function Button({ variant = 'primary', size = 'md', loading = false, className = '', disabled, children, ...rest }: ButtonProps) {
  return (
    <button
      className={`inline-flex items-center justify-center font-medium transition-all duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-midnight disabled:opacity-50 disabled:pointer-events-none ${btnVariants[variant]} ${btnSizes[size]} ${className}`}
      disabled={disabled || loading}
      {...rest}
    >
      {loading && <LoaderIcon className="animate-spin" />}
      {children}
    </button>
  );
}

function LinkButton({
  to,
  variant = 'primary',
  size = 'md',
  className = '',
  onClick,
  children,
}: {
  to: string;
  variant?: BtnVariant;
  size?: BtnSize;
  className?: string;
  onClick?: () => void;
  children: ReactNode;
}) {
  return (
    <Link to={to} onClick={onClick} className={`inline-flex items-center justify-center font-medium transition-all duration-200 ${btnVariants[variant]} ${btnSizes[size]} ${className}`}>
      {children}
    </Link>
  );
}

function LoaderIcon({ className = '' }: { className?: string }) {
  return (
    <svg className={`animate-spin ${className}`} width="16" height="16" viewBox="0 0 24 24" fill="none" aria-label="Loading">
      <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" className="opacity-25" />
      <path d="M22 12a10 10 0 0 1-10 10" stroke="currentColor" strokeWidth="4" strokeLinecap="round" />
    </svg>
  );
}

function Card({ children, className = '', hover = false }: { children: ReactNode; className?: string; hover?: boolean }) {
  return (
    <div
      className={`bg-midnight-100 border border-white/[0.06] rounded-2xl shadow-card ${
        hover ? 'transition-all duration-300 hover:border-electric-500/30 hover:shadow-card-hover hover:-translate-y-0.5' : ''
      } ${className}`}
    >
      {children}
    </div>
  );
}

function CardHeader({ title, subtitle, icon, action }: { title: string; subtitle?: string; icon?: ReactNode; action?: ReactNode }) {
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

function ProgressBar({ value, className = '', showLabel = false }: { value: number; className?: string; showLabel?: boolean }) {
  const pct = Math.min(100, Math.max(0, Math.round(value)));
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="flex-1 h-2 rounded-full bg-white/[0.07] overflow-hidden">
        <div className="h-full rounded-full bg-gradient-primary transition-all duration-500" style={{ width: `${pct}%` }} />
      </div>
      {showLabel && <span className="text-xs font-medium text-slate-400 tabular-nums">{pct}%</span>}
    </div>
  );
}

function Modal({ open, onClose, title, children, wide = false }: { open: boolean; onClose: () => void; title: string; children: ReactNode; wide?: boolean }) {
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={title}>
      <div className="absolute inset-0 bg-black/70 backdrop-blur-sm animate-fade-in" onClick={onClose} />
      <div
        className={`relative w-full ${wide ? 'max-w-3xl' : 'max-w-lg'} max-h-[85vh] overflow-y-auto bg-midnight-100 border border-white/10 rounded-2xl shadow-card animate-fade-in-up`}
      >
        <div className="sticky top-0 flex items-center justify-between gap-4 px-6 py-4 border-b border-white/[0.06] bg-midnight-100 rounded-t-2xl">
          <h3 className="font-display font-semibold text-white">{title}</h3>
          <button onClick={onClose} aria-label="Close" className="p-1.5 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.08] transition-colors">
            <X size={18} />
          </button>
        </div>
        <div className="p-6">{children}</div>
      </div>
    </div>
  );
}

const baseField =
  'w-full bg-midnight-50 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-electric-500/60 focus:ring-2 focus:ring-electric-500/20 transition-colors';

function Field({ label, hint, children }: { label: string; hint?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="block text-sm font-medium text-slate-200 mb-1.5">{label}</span>
      {children}
      {hint && <span className="block text-xs text-slate-500 mt-1.5">{hint}</span>}
    </label>
  );
}

function TextInput(props: InputHTMLAttributes<HTMLInputElement>) {
  return <input {...props} className={`${baseField} ${props.className ?? ''}`} />;
}

function Select(props: SelectHTMLAttributes<HTMLSelectElement>) {
  return (
    <select
      {...props}
      className={`${baseField} appearance-none bg-[url('data:image/svg+xml;charset=utf-8,%3Csvg%20xmlns%3D%22http%3A//www.w3.org/2000/svg%22%20width%3D%2216%22%20height%3D%2216%22%20viewBox%3D%220%200%2024%2024%22%20fill%3D%22none%22%20stroke%3D%22%2394a3b8%22%20stroke-width%3D%222%22%3E%3Cpath%20d%3D%22m6%209%206%206%206-6%22/%3E%3C/svg%3E')] bg-[position:right_0.9rem_center] bg-no-repeat pr-10 ${props.className ?? ''}`}
    />
  );
}

function TextArea(props: TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return <textarea {...props} className={`${baseField} min-h-[100px] resize-y ${props.className ?? ''}`} />;
}

function TagInput({ tags, onChange, placeholder }: { tags: string[]; onChange: (tags: string[]) => void; placeholder?: string }) {
  return (
    <div className="flex flex-wrap items-center gap-2 bg-midnight-50 border border-white/10 rounded-xl px-3 py-2 focus-within:border-electric-500/60 focus-within:ring-2 focus-within:ring-electric-500/20 transition-colors">
      {tags.map((tag) => (
        <span key={tag} className="inline-flex items-center gap-1 bg-electric-500/15 text-electric-300 border border-electric-500/30 rounded-full pl-2.5 pr-1.5 py-0.5 text-xs font-medium">
          {tag}
          <button
            type="button"
            onClick={() => onChange(tags.filter((t) => t !== tag))}
            aria-label={`Remove ${tag}`}
            className="rounded-full p-0.5 hover:bg-electric-500/30 transition-colors"
          >
            <X size={11} />
          </button>
        </span>
      ))}
      <input
        type="text"
        placeholder={placeholder}
        className="flex-1 min-w-[120px] bg-transparent text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none py-1"
        onKeyDown={(e) => {
          const value = e.currentTarget.value.trim();
          if ((e.key === 'Enter' || e.key === ',') && value) {
            e.preventDefault();
            if (!tags.includes(value)) onChange([...tags, value]);
            e.currentTarget.value = '';
          }
        }}
        onBlur={(e) => {
          const value = e.currentTarget.value.trim();
          if (value && !tags.includes(value)) {
            onChange([...tags, value]);
            e.currentTarget.value = '';
          }
        }}
      />
    </div>
  );
}

function EmptyState({ icon, title, description, action }: { icon?: ReactNode; title: string; description?: string; action?: ReactNode }) {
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

function DemoBanner({ children }: { children: ReactNode }) {
  return (
    <div className="flex items-start gap-3 rounded-xl border border-amber-500/25 bg-amber-500/[0.07] px-4 py-3">
      <Lightbulb size={16} className="text-amber-400 shrink-0 mt-0.5" />
      <p className="text-sm text-amber-200/90">{children}</p>
    </div>
  );
}

type ToastType = 'success' | 'error' | 'info';

interface Toast {
  id: number;
  type: ToastType;
  message: string;
}

const ToastContext = createContext<{ showToast: (type: ToastType, message: string) => void }>({ showToast: () => {} });

function useToast() {
  return useContext(ToastContext);
}

function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([]);

  const showToast = useCallback((type: ToastType, message: string) => {
    const id = Date.now() + Math.random();
    setToasts((prev) => [...prev, { id, type, message }]);
    window.setTimeout(() => setToasts((prev) => prev.filter((t) => t.id !== id)), 3500);
  }, []);

  const dismiss = (id: number) => setToasts((prev) => prev.filter((t) => t.id !== id));

  const toastIcons: Record<ToastType, ReactNode> = {
    success: <CheckCircle2 size={18} className="text-emerald-400" />,
    error: <AlertCircle size={18} className="text-red-400" />,
    info: <Info size={18} className="text-skyblue-400" />,
  };

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <div className="fixed bottom-4 right-4 z-[60] flex flex-col gap-2 w-[calc(100%-2rem)] max-w-sm">
        {toasts.map((toast) => (
          <div key={toast.id} className="flex items-center gap-3 bg-midnight-200 border border-white/10 rounded-xl px-4 py-3 shadow-card animate-slide-in" role="status">
            {toastIcons[toast.type]}
            <p className="flex-1 text-sm text-slate-100">{toast.message}</p>
            <button onClick={() => dismiss(toast.id)} aria-label="Dismiss" className="p-1 rounded text-slate-500 hover:text-white transition-colors">
              <X size={14} />
            </button>
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  );
}

const featureIconMap: Record<string, typeof Sparkles> = {
  sparkles: Sparkles,
  map: Map,
  briefcase: Briefcase,
  trending: TrendingUp,
  brain: BrainCircuit,
  cap: GraduationCap,
  rocket: Rocket,
  compass: Compass,
};

function FeatureIcon({ name, size = 20, className = '' }: { name: string; size?: number; className?: string }) {
  const Icon = featureIconMap[name] ?? Sparkles;
  return <Icon size={size} className={className} />;
}

function Logo({ size = 'md' }: { size?: 'md' | 'lg' }) {
  const iconSize = size === 'lg' ? 'w-10 h-10' : 'w-8 h-8';
  const icon = size === 'lg' ? 22 : 18;
  const text = size === 'lg' ? 'text-xl' : 'text-base';

  return (
    <Link to="/" className="flex items-center gap-2.5 group" aria-label="SkillBridge AI home">
      <span className={`${iconSize} rounded-xl bg-gradient-primary flex items-center justify-center text-white shadow-glow-sm transition-shadow group-hover:shadow-glow`}>
        <GraduationCap size={icon} strokeWidth={2.2} />
      </span>
      <span className={`font-display font-bold text-white tracking-tight ${text}`}>
        SkillBridge<span className="text-gradient"> AI</span>
      </span>
    </Link>
  );
}

/* =============================================================
   Layout (app shell with responsive sidebar)
============================================================= */

const appNav = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/analyzer', label: 'Skill Analyzer', icon: Sparkles },
  { to: '/roadmap', label: 'Learning Roadmap', icon: Map },
  { to: '/portfolio', label: 'Portfolio Builder', icon: Briefcase },
  { to: '/settings', label: 'Settings', icon: SettingsIcon },
];

function AppLayout() {
  const [open, setOpen] = useState(false);

  const navContent = (
    <>
      <div className="px-5 h-16 flex items-center justify-between border-b border-white/[0.06]">
        <Logo />
        <button
          className="lg:hidden p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.06]"
          onClick={() => setOpen(false)}
          aria-label="Close menu"
        >
          <X size={20} />
        </button>
      </div>
      <nav className="flex-1 px-3 py-4 space-y-1">
        {appNav.map(({ to, label, icon: Icon }) => (
          <NavLink
            key={to}
            to={to}
            onClick={() => setOpen(false)}
            className={({ isActive }) =>
              `flex items-center gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                isActive
                  ? 'bg-gradient-primary-soft text-white border border-electric-500/25'
                  : 'text-slate-400 hover:text-white hover:bg-white/[0.05] border border-transparent'
              }`
            }
          >
            <Icon size={18} />
            {label}
          </NavLink>
        ))}
      </nav>
      <div className="p-4 border-t border-white/[0.06]">
        <div className="flex items-start gap-2.5 rounded-xl bg-amber-500/[0.06] border border-amber-500/20 px-3.5 py-3">
          <Info size={15} className="text-amber-400 shrink-0 mt-0.5" />
          <p className="text-xs text-amber-200/80 leading-relaxed">
            Demo mode — AI features use curated sample data until a backend is connected.
          </p>
        </div>
        <Link
          to="/"
          className="mt-3 flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm text-slate-400 hover:text-white hover:bg-white/[0.05] transition-colors"
        >
          <ArrowLeft size={16} /> Back to home
        </Link>
      </div>
    </>
  );

  return (
    <div className="min-h-screen flex">
      <aside className="hidden lg:flex flex-col w-64 shrink-0 border-r border-white/[0.06] bg-midnight-50/60 fixed inset-y-0">{navContent}</aside>

      {open && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-72 bg-midnight-100 border-r border-white/[0.06] flex flex-col animate-slide-in">{navContent}</aside>
        </div>
      )}

      <div className="flex-1 lg:ml-64 min-w-0">
        <div className="lg:hidden sticky top-0 z-30 flex items-center justify-between h-16 px-4 bg-midnight/90 backdrop-blur-lg border-b border-white/[0.06]">
          <Logo />
          <button className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/[0.06]" onClick={() => setOpen(true)} aria-label="Open menu">
            <Menu size={22} />
          </button>
        </div>
        <main className="p-4 sm:p-6 lg:p-8 max-w-6xl mx-auto">
          <Outlet />
        </main>
      </div>
    </div>
  );
}

/* =============================================================
   Landing page
============================================================= */

const landingLinks = [
  { to: '#features', label: 'Features' },
  { to: '#how-it-works', label: 'How It Works' },
  { to: '#benefits', label: 'Benefits' },
];

function LandingNav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${scrolled ? 'bg-midnight/90 backdrop-blur-lg border-b border-white/[0.06]' : 'bg-transparent'}`}>
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" aria-label="SkillBridge AI home" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {landingLinks.map((l) => (
            <a key={l.to} href={l.to} className="text-sm text-slate-300 hover:text-white transition-colors">
              {l.label}
            </a>
          ))}
        </div>

        <div className="hidden md:flex items-center gap-3">
          <LinkButton to="/dashboard" variant="ghost" size="sm">
            Sign in
          </LinkButton>
          <LinkButton to="/dashboard" size="sm">
            Get Started <ArrowRight size={15} />
          </LinkButton>
        </div>

        <button
          className="md:hidden p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/[0.06] transition-colors"
          onClick={() => setOpen(!open)}
          aria-label={open ? 'Close menu' : 'Open menu'}
          aria-expanded={open}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </nav>

      {open && (
        <div className="md:hidden bg-midnight-100 border-t border-white/[0.06] px-4 py-4 flex flex-col gap-1 animate-fade-in">
          {landingLinks.map((l) => (
            <a key={l.to} href={l.to} onClick={() => setOpen(false)} className="px-3 py-2.5 rounded-lg text-sm text-slate-300 hover:text-white hover:bg-white/[0.06] transition-colors">
              {l.label}
            </a>
          ))}
          <div className="flex items-center gap-3 mt-3 px-1">
            <LinkButton to="/dashboard" variant="secondary" size="sm" className="flex-1">
              Sign in
            </LinkButton>
            <LinkButton to="/dashboard" size="sm" className="flex-1">
              Get Started
            </LinkButton>
          </div>
        </div>
      )}
    </header>
  );
}

function LandingFooter() {
  return (
    <footer className="border-t border-white/[0.06]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <Logo />
          <nav className="flex flex-wrap items-center justify-center gap-x-8 gap-y-2 text-sm text-slate-400">
            <a href="#features" className="hover:text-white transition-colors">Features</a>
            <a href="#how-it-works" className="hover:text-white transition-colors">How It Works</a>
            <Link to="/dashboard" className="hover:text-white transition-colors">Dashboard</Link>
          </nav>
          <p className="flex items-center gap-1.5 text-sm text-slate-500">
            Built for students <CheckCircle2 size={15} className="text-emerald-400" />
          </p>
        </div>
        <div className="mt-8 pt-8 border-t border-white/[0.06] text-center text-xs text-slate-500">
          © {new Date().getFullYear()} SkillBridge AI. Demonstration build — AI features run on curated sample data.
        </div>
      </div>
    </footer>
  );
}

function ProductPreview() {
  return (
    <div className="relative">
      <div className="absolute -inset-6 bg-gradient-primary-soft blur-3xl rounded-full opacity-60 pointer-events-none" />
      <Card className="relative overflow-hidden bg-gradient-surface">
        <div className="flex items-center gap-2 px-5 py-3 border-b border-white/[0.06]">
          <span className="w-3 h-3 rounded-full bg-red-400/70" />
          <span className="w-3 h-3 rounded-full bg-amber-400/70" />
          <span className="w-3 h-3 rounded-full bg-emerald-400/70" />
          <span className="ml-3 text-xs text-slate-500">skillbridge.ai — dashboard</span>
        </div>
        <div className="grid grid-cols-3 gap-4 p-5 sm:p-6">
          <div className="col-span-3 sm:col-span-2 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-slate-500">Current goal</p>
                <p className="text-sm font-medium text-white">Frontend Developer path</p>
              </div>
              <Badge tone="violet">
                <Zap size={12} /> Week 5
              </Badge>
            </div>
            <div className="space-y-3">
              {[
                { name: 'React & Component Design', value: 64 },
                { name: 'JavaScript Fundamentals', value: 82 },
                { name: 'UI Design with Figma', value: 45 },
              ].map((s) => (
                <div key={s.name}>
                  <div className="flex items-center justify-between text-xs mb-1.5">
                    <span className="text-slate-300">{s.name}</span>
                    <span className="text-slate-500 tabular-nums">{s.value}%</span>
                  </div>
                  <ProgressBar value={s.value} />
                </div>
              ))}
            </div>
            <div className="flex items-end gap-2 h-24 pt-2">
              {[45, 80, 30, 95, 60, 20, 70].map((h, i) => (
                <div key={i} className="flex-1 flex flex-col items-center gap-1.5">
                  <div className="w-full flex-1 flex items-end">
                    <div className={`w-full rounded-md ${i === 3 ? 'bg-gradient-primary' : 'bg-white/[0.08]'}`} style={{ height: `${h}%` }} />
                  </div>
                  <span className="text-[10px] text-slate-600">{'MTWTFSS'[i]}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="col-span-3 sm:col-span-1 space-y-3">
            <div className="rounded-xl bg-white/[0.04] border border-white/[0.06] p-4">
              <Sparkles size={16} className="text-electric-400 mb-2" />
              <p className="text-xs font-medium text-white">Next milestone</p>
              <p className="text-xs text-slate-400 mt-1">Deploy a project publicly</p>
              <Badge tone="green" className="mt-3">
                <CheckCircle2 size={12} /> 11 of 16 done
              </Badge>
            </div>
            <div className="rounded-xl bg-white/[0.04] border border-white/[0.06] p-4">
              <Compass size={16} className="text-skyblue-400 mb-2" />
              <p className="text-xs font-medium text-white">Recommended</p>
              <p className="text-xs text-slate-400 mt-1">TypeScript Basics</p>
              <Badge tone="blue" className="mt-3">
                <Target size={12} /> 92% match
              </Badge>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}

function Landing() {
  return (
    <div className="min-h-screen">
      {/* Hero */}
      <section className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(600px circle at 20% 10%, rgba(139,92,246,0.12), transparent 60%), radial-gradient(600px circle at 80% 20%, rgba(56,189,248,0.10), transparent 60%)',
          }}
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-3xl mx-auto text-center">
            <Badge tone="violet" className="mb-6 animate-fade-in-up">
              <Sparkles size={13} /> Your AI-powered career copilot
            </Badge>
            <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.15] tracking-tight animate-fade-in-up">
              Your Skills. Your Future. <span className="text-gradient">Your Bridge to Success.</span>
            </h1>
            <p className="mt-6 text-lg text-slate-400 leading-relaxed max-w-2xl mx-auto animate-fade-in-up">
              SkillBridge AI helps students discover their strengths, learn the career skills that actually matter, and turn
              what they build into a portfolio that opens doors.
            </p>
            <div className="mt-9 flex flex-col sm:flex-row items-center justify-center gap-4 animate-fade-in-up">
              <LinkButton to="/analyzer" size="lg">
                Build My Career Path <ArrowRight size={18} />
              </LinkButton>
              <a
                href="#features"
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3.5 text-base rounded-xl font-medium bg-white/[0.06] text-slate-100 border border-white/10 hover:bg-white/[0.1] hover:border-white/20 transition-all duration-200"
              >
                <Play size={16} /> Explore Features
              </a>
            </div>
            <p className="mt-5 text-xs text-slate-500">Free demo — no sign-up required</p>
          </div>

          <div className="mt-16 sm:mt-20 max-w-5xl mx-auto animate-fade-in-up">
            <ProductPreview />
          </div>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 sm:py-28 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-14">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">Four tools, one journey</h2>
            <p className="mt-4 text-slate-400 text-lg">Everything you need to go from “where do I start?” to a portfolio you’re proud of.</p>
          </div>
          <div className="grid sm:grid-cols-2 gap-5 lg:gap-6">
            {landingFeatures.map((f) => (
              <Card key={f.title} hover className="p-6 sm:p-8">
                <div className="w-11 h-11 rounded-xl bg-gradient-primary-soft border border-electric-500/20 flex items-center justify-center text-electric-400 mb-5">
                  <FeatureIcon name={f.icon} size={22} />
                </div>
                <h3 className="font-display text-lg font-semibold text-white">{f.title}</h3>
                <p className="mt-2 text-slate-400 leading-relaxed">{f.description}</p>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* How it works */}
      <section id="how-it-works" className="py-20 sm:py-28 scroll-mt-16 border-y border-white/[0.04] bg-midnight-50/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mx-auto text-center mb-14">
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">How it works</h2>
            <p className="mt-4 text-slate-400 text-lg">Three steps from confusion to clarity.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {landingSteps.map((s) => (
              <div key={s.number}>
                <span className="font-display text-4xl font-bold bg-gradient-text bg-clip-text text-transparent">{s.number}</span>
                <h3 className="mt-4 font-display text-xl font-semibold text-white">{s.title}</h3>
                <p className="mt-2 text-slate-400 leading-relaxed">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section id="benefits" className="py-20 sm:py-28 scroll-mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">Why students choose SkillBridge</h2>
            <p className="mt-4 text-slate-400 text-lg leading-relaxed">
              Most career advice is generic. SkillBridge builds a plan around you — your interests, your schedule and your goals.
            </p>
            <div className="mt-8">
              <LinkButton to="/analyzer" size="lg">
                Start Exploring Free <ArrowRight size={18} />
              </LinkButton>
            </div>
          </div>
          <ul className="space-y-4">
            {landingBenefits.map((b) => (
              <li key={b} className="flex items-start gap-3">
                <CheckCircle2 size={20} className="text-emerald-400 shrink-0 mt-0.5" />
                <span className="text-slate-300 leading-relaxed">{b}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Final CTA */}
      <section className="pb-24">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <Card className="relative overflow-hidden text-center px-6 py-14 sm:py-20 bg-gradient-surface">
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ background: 'radial-gradient(400px circle at 50% 0%, rgba(139,92,246,0.15), transparent 70%)' }}
            />
            <div className="relative">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">Your future self will thank you</h2>
              <p className="mt-4 text-slate-400 text-lg max-w-xl mx-auto">
                Start with a five-minute skill discovery session. No credit card, no sign-up — just clarity.
              </p>
              <div className="mt-8 flex flex-col sm:flex-row justify-center gap-4">
                <LinkButton to="/analyzer" size="lg">
                  Build My Career Path <ArrowRight size={18} />
                </LinkButton>
                <LinkButton to="/dashboard" variant="secondary" size="lg">
                  See the Dashboard
                </LinkButton>
              </div>
            </div>
          </Card>
        </div>
      </section>
    </div>
  );
}

/* =============================================================
   Dashboard
============================================================= */

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

function Dashboard() {
  const { profileState, roadmap, roadmapProgress } = useAppData();
  const weeklyMax = Math.max(...profileState.weeklyActivity, 1);
  const nextTask = roadmap.flatMap((w) => w.tasks).find((t) => !t.done);

  return (
    <div className="space-y-6 animate-fade-in">
      <DemoBanner>
        You’re viewing the demo experience with sample student data — everything on this page is editable and saved in your
        browser.
      </DemoBanner>

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">Welcome back, {profileState.name.split(' ')[0] || 'Student'}</h1>
          <p className="text-slate-400 mt-1">Here’s your learning journey at a glance.</p>
        </div>
        <Badge tone="violet" className="self-start sm:self-auto">
          <Flame size={13} /> 12-day streak
        </Badge>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: Target, label: 'Current Goal', value: profileState.goal },
          { icon: Clock, label: 'Daily Commitment', value: `${profileState.hoursPerDay} hrs/day` },
          { icon: Trophy, label: 'Roadmap Progress', value: `${Math.round(roadmapProgress)}%` },
          { icon: Sparkles, label: 'Projects Built', value: String(profileState.projects.length) },
        ].map(({ icon: Icon, label, value }) => (
          <Card key={label} className="p-4 sm:p-5" hover>
            <Icon size={18} className="text-electric-400 mb-3" />
            <p className="text-xs text-slate-500">{label}</p>
            <p className="text-sm sm:text-base font-semibold text-white mt-0.5 truncate">{value}</p>
          </Card>
        ))}
      </div>

      <div className="grid lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader
              title="Skill Development Progress"
              subtitle="Skills from your active learning plan"
              icon={<Sparkles size={18} />}
              action={
                <LinkButton to="/analyzer" variant="secondary" size="sm">
                  Analyze
                </LinkButton>
              }
            />
            <div className="p-5 sm:p-6 space-y-5">
              {profileState.skillProgress.map((s) => (
                <div key={s.name}>
                  <div className="flex items-center justify-between text-sm mb-1.5">
                    <span className="text-slate-200">{s.name}</span>
                    <span className="text-slate-500 tabular-nums">{s.progress}%</span>
                  </div>
                  <ProgressBar value={s.progress} />
                </div>
              ))}
            </div>
          </Card>

          <Card>
            <CardHeader title="Weekly Learning Activity" subtitle="Minutes practiced each day (this week)" icon={<Clock size={18} />} />
            <div className="p-5 sm:p-6">
              <div className="flex items-end gap-2 sm:gap-3 h-36">
                {profileState.weeklyActivity.map((v, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-2">
                    <div className="w-full flex-1 flex items-end">
                      <div
                        className={`w-full rounded-lg transition-all duration-500 ${v === weeklyMax ? 'bg-gradient-primary' : 'bg-white/[0.09] hover:bg-white/[0.15]'}`}
                        style={{ height: `${Math.max((v / weeklyMax) * 100, 6)}%` }}
                        title={`${v} min`}
                      />
                    </div>
                    <span className="text-[11px] text-slate-500">{days[i]}</span>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-xs text-slate-500">
                Total this week:{' '}
                <span className="text-slate-300 font-medium">{profileState.weeklyActivity.reduce((a, b) => a + b, 0)} minutes</span>
              </p>
            </div>
          </Card>

          <Card>
            <CardHeader
              title="Recent Projects"
              subtitle="Your latest portfolio work"
              icon={<Briefcase size={18} />}
              action={
                <LinkButton to="/portfolio" variant="secondary" size="sm">
                  Manage
                </LinkButton>
              }
            />
            {profileState.projects.length === 0 ? (
              <EmptyState
                icon={<Briefcase size={24} />}
                title="No projects yet"
                description="Projects you add in the Portfolio Builder will appear here."
                action={<LinkButton to="/portfolio">Add Your First Project</LinkButton>}
              />
            ) : (
              <div className="divide-y divide-white/[0.05]">
                {profileState.projects.slice(0, 3).map((p) => (
                  <Link key={p.id} to="/portfolio" className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 hover:bg-white/[0.03] transition-colors group">
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-white truncate">{p.title}</p>
                      <p className="text-xs text-slate-500 mt-0.5 truncate">{p.skills.join(' • ')}</p>
                    </div>
                    <div className="flex items-center gap-3 shrink-0">
                      <Badge tone={p.status === 'Completed' ? 'green' : 'amber'}>{p.status}</Badge>
                      <ChevronRight size={16} className="text-slate-600 group-hover:text-slate-300 transition-colors" />
                    </div>
                  </Link>
                ))}
              </div>
            )}
          </Card>
        </div>

        <div className="space-y-6">
          <Card>
            <CardHeader
              title="Learning Roadmap"
              subtitle={`${profileState.activeSkill} — Week ${roadmap.findIndex((w) => w.tasks.some((t) => !t.done)) + 1 || roadmap.length} of ${roadmap.length}`}
              icon={<Map size={18} />}
            />
            <div className="p-5 sm:p-6 space-y-4">
              <ProgressBar value={roadmapProgress} showLabel />
              {nextTask ? (
                <div className="rounded-xl bg-white/[0.04] border border-white/[0.06] p-4">
                  <p className="text-xs text-slate-500 mb-1">Next up</p>
                  <p className="text-sm text-white font-medium">{nextTask.title}</p>
                  <Badge tone="blue" className="mt-3">
                    {nextTask.type}
                  </Badge>
                </div>
              ) : (
                <p className="text-sm text-emerald-300">All tasks complete — amazing work!</p>
              )}
              <LinkButton to="/roadmap" variant="secondary" size="sm" className="w-full">
                Open Roadmap <ArrowRight size={15} />
              </LinkButton>
            </div>
          </Card>

          <Card>
            <CardHeader title="Recommended for You" subtitle="Based on your demo profile" icon={<Sparkles size={18} />} />
            <div className="divide-y divide-white/[0.05]">
              {recommendedSkills.map((r) => (
                <div key={r.name} className="px-5 sm:px-6 py-4">
                  <div className="flex items-center justify-between gap-3">
                    <p className="text-sm font-medium text-white">{r.name}</p>
                    <Badge tone={r.tone}>{r.match}</Badge>
                  </div>
                  <p className="text-xs text-slate-500 mt-1">{r.reason}</p>
                </div>
              ))}
            </div>
            <div className="px-5 sm:px-6 pb-5">
              <LinkButton to="/analyzer" variant="secondary" size="sm" className="w-full">
                Analyze My Skills
              </LinkButton>
            </div>
          </Card>

          <Card>
            <CardHeader title="Quick Access" subtitle="Jump into any tool" />
            <div className="p-5 sm:p-6 grid gap-3">
              {[
                { to: '/analyzer', label: 'Skill Analyzer', desc: 'Discover what to learn', icon: Sparkles },
                { to: '/roadmap', label: 'Learning Roadmap', desc: 'Track weekly milestones', icon: Map },
                { to: '/portfolio', label: 'Portfolio Builder', desc: 'Showcase your work', icon: Briefcase },
              ].map(({ to, label, desc, icon: Icon }) => (
                <Link
                  key={to}
                  to={to}
                  className="flex items-center gap-4 rounded-xl border border-white/[0.06] bg-white/[0.03] p-4 hover:border-electric-500/30 hover:bg-white/[0.05] transition-all duration-200 group"
                >
                  <span className="w-9 h-9 rounded-lg bg-gradient-primary-soft border border-electric-500/20 flex items-center justify-center text-electric-400">
                    <Icon size={17} />
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="block text-sm font-medium text-white">{label}</span>
                    <span className="block text-xs text-slate-500">{desc}</span>
                  </span>
                  <ArrowRight size={16} className="text-slate-600 group-hover:text-electric-400 transition-colors" />
                </Link>
              ))}
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}

/* =============================================================
   AI Skill Analyzer
============================================================= */

const emptyInput: AnalyzerInput = {
  interests: '',
  level: 'Beginner',
  careerGoals: '',
  hoursPerDay: 1,
  learningStyle: 'Hands-on projects',
  existingSkills: [],
};

function Analyzer() {
  const [form, setForm] = useState<AnalyzerInput>(emptyInput);
  const [results, setResults] = useState<SkillRecommendation[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { showToast } = useToast();
  const navigate = useNavigate();
  const { setProfileState } = useAppData();

  const chooseSkill = (skill: string) => {
    setProfileState((s) => ({ ...s, activeSkill: skill }));
    navigate('/roadmap', { state: { regenerate: skill } });
  };

  const set = <K extends keyof AnalyzerInput>(key: K, value: AnalyzerInput[K]) => setForm((f) => ({ ...f, [key]: value }));

  const analyze = async () => {
    if (!form.interests.trim() || !form.careerGoals.trim()) {
      setError('Please fill in your interests and career goals so the demo results can be tailored.');
      return;
    }
    setError(null);
    setLoading(true);
    try {
      const res = await aiService.analyzeSkills(form);
      setResults(res);
      showToast('success', 'Demo analysis ready — see your sample results below.');
      setTimeout(() => document.getElementById('results')?.scrollIntoView({ behavior: 'smooth' }), 100);
    } catch {
      setError('Something went wrong generating the demo preview. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  const reset = () => {
    setForm(emptyInput);
    setResults(null);
    setError(null);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">AI Skill Analyzer</h1>
        <p className="text-slate-400 mt-1">Tell us about yourself and discover which career skills are worth your time.</p>
      </div>

      <DemoBanner>
        Demo preview: results are generated from curated sample data — no real AI analysis yet. A live AI backend (e.g. NVIDIA
        NIM) will replace this once connected.
      </DemoBanner>

      <div className="grid lg:grid-cols-2 gap-6 items-start">
        <Card>
          <CardHeader title="About You" subtitle="Five quick questions" icon={<Sparkles size={18} />} />
          <div className="p-5 sm:p-6 space-y-5">
            <Field label="What are your interests?" hint="What do you enjoy doing or learning about?">
              <TextArea
                value={form.interests}
                onChange={(e) => set('interests', e.target.value)}
                placeholder="e.g. building websites, design, solving puzzles, video editing"
              />
            </Field>
            <Field label="Current skill level">
              <Select value={form.level} onChange={(e) => set('level', e.target.value)}>
                <option>Complete beginner</option>
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </Select>
            </Field>
            <Field label="Career interests" hint="What kind of work or role appeals to you?">
              <TextArea
                value={form.careerGoals}
                onChange={(e) => set('careerGoals', e.target.value)}
                placeholder="e.g. becoming a web developer, freelancing, working in AI"
              />
            </Field>
            <Field label={`Learning time: ${form.hoursPerDay} hour${form.hoursPerDay > 1 ? 's' : ''} per day`}>
              <input
                type="range"
                min={1}
                max={6}
                value={form.hoursPerDay}
                onChange={(e) => set('hoursPerDay', Number(e.target.value))}
                className="w-full accent-[#8B5CF6] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-500 mt-1">
                <span>1h</span>
                <span>6h</span>
              </div>
            </Field>
            <Field label="Preferred learning style">
              <Select value={form.learningStyle} onChange={(e) => set('learningStyle', e.target.value)}>
                <option>Hands-on projects</option>
                <option>Video tutorials</option>
                <option>Reading & documentation</option>
                <option>Interactive courses</option>
              </Select>
            </Field>
            <Field label="Skills you already have" hint="Press Enter or comma to add">
              <TagInput tags={form.existingSkills} onChange={(tags) => set('existingSkills', tags)} placeholder="e.g. HTML, Python…" />
            </Field>

            {error && (
              <p className="text-sm text-red-300 bg-red-500/10 border border-red-500/25 rounded-xl px-4 py-3">{error}</p>
            )}

            <div className="flex flex-col sm:flex-row gap-3 pt-1">
              <Button onClick={analyze} loading={loading} className="flex-1" size="lg">
                {!loading && <Sparkles size={18} />}
                {loading ? 'Analyzing your profile…' : 'Analyze My Skills'}
              </Button>
              <Button variant="secondary" size="lg" onClick={reset}>
                <RotateCcw size={16} /> Reset
              </Button>
            </div>
          </div>
        </Card>

        <div id="results" className="space-y-4 scroll-mt-24">
          {loading && (
            <Card className="p-6 space-y-4">
              {[0, 1, 2].map((i) => (
                <div key={i} className="animate-pulse space-y-3">
                  <div className="h-5 w-1/3 bg-white/[0.07] rounded-lg" />
                  <div className="h-3 w-full bg-white/[0.05] rounded-lg" />
                  <div className="h-3 w-2/3 bg-white/[0.05] rounded-lg" />
                </div>
              ))}
            </Card>
          )}

          {!loading && !results && (
            <Card className="min-h-[400px] flex items-center justify-center">
              <EmptyState
                icon={<Sparkles size={24} />}
                title="Your results will appear here"
                description="Fill in the form and press Analyze My Skills to see a sample of personalized skill recommendations."
              />
            </Card>
          )}

          {!loading &&
            results &&
            results.map((r) => (
              <Card key={r.name} hover className="p-5 sm:p-6 animate-fade-in-up">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-display font-semibold text-white text-lg">{r.name}</h3>
                    <div className="flex flex-wrap items-center gap-2 mt-2">
                      <Badge tone={difficultyTone[r.difficulty]}>{r.difficulty}</Badge>
                      <Badge tone="neutral">
                        <Clock size={12} /> ~{r.hours} hours
                      </Badge>
                    </div>
                  </div>
                  <div className="text-right shrink-0">
                    <p className="text-xs text-slate-500 mb-1">Match</p>
                    <p className="font-display text-xl font-bold text-gradient">{r.relevance}%</p>
                  </div>
                </div>

                <p className="mt-4 text-sm text-slate-300 leading-relaxed">{r.why}</p>

                <div className="mt-4">
                  <ProgressBar value={r.relevance} />
                </div>

                <div className="mt-5 grid sm:grid-cols-2 gap-5">
                  <div>
                    <p className="flex items-center gap-1.5 text-xs font-medium text-slate-400 uppercase tracking-wide mb-2">
                      <TrendingUp size={13} /> Career relevance
                    </p>
                    <ul className="space-y-1.5">
                      {r.careers.map((c) => (
                        <li key={c} className="text-sm text-slate-300 flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-skyblue-400 shrink-0" /> {c}
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <p className="flex items-center gap-1.5 text-xs font-medium text-slate-400 uppercase tracking-wide mb-2">
                      <ListChecks size={13} /> Suggested next steps
                    </p>
                    <ol className="space-y-1.5">
                      {r.nextSteps.map((s, idx) => (
                        <li key={s} className="text-sm text-slate-300 flex items-start gap-2">
                          <span className="text-electric-400 font-medium tabular-nums shrink-0">{idx + 1}.</span> {s}
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>

                <div className="mt-5 flex justify-end border-t border-white/[0.06] pt-4">
                  <Button size="sm" onClick={() => chooseSkill(r.name)}>
                    Start Learning This Skill <ArrowRight size={15} />
                  </Button>
                </div>
              </Card>
            ))}

          {results && (
            <Button variant="secondary" className="w-full" size="lg" onClick={() => navigate('/roadmap')}>
              Continue to Your Learning Roadmap <ArrowRight size={17} />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}

/* =============================================================
   Learning Roadmap
============================================================= */

const taskIcons = {
  Learn: BookOpen,
  Practice: Hammer,
  Project: FolderKanban,
  Review: ClipboardCheck,
};

const taskTones = {
  Learn: 'blue',
  Practice: 'violet',
  Project: 'green',
  Review: 'amber',
} as const;

function Roadmap() {
  const { roadmap, setRoadmap, toggleTask, roadmapProgress, profileState, setProfileState } = useAppData();
  const { showToast } = useToast();
  const location = useLocation();
  const navigate = useNavigate();
  const incomingSkill = (location.state as { regenerate?: string } | null)?.regenerate ?? null;
  const [regenOpen, setRegenOpen] = useState(() => !!incomingSkill);
  const [regenSkill, setRegenSkill] = useState(incomingSkill ?? profileState.activeSkill);
  const [regenWeeks, setRegenWeeks] = useState(5);

  const applyRegeneration = () => {
    const skill = regenSkill.trim() || profileState.activeSkill;
    setRoadmap(generateRoadmap(skill, regenWeeks));
    setProfileState((s) => ({ ...s, activeSkill: skill }));
    setRegenOpen(false);
    navigate('/roadmap', { replace: true, state: null });
    showToast('success', `New ${regenWeeks}-week roadmap created for ${skill}`);
  };
  const totalTasks = roadmap.flatMap((w) => w.tasks).length;
  const doneTasks = roadmap.flatMap((w) => w.tasks).filter((t) => t.done).length;
  const totalWeeks = roadmap.length;
  const currentWeek = Math.min(totalWeeks, roadmap.findIndex((w) => w.tasks.some((t) => !t.done)) + 1 || totalWeeks);

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">Learning Roadmap</h1>
          <p className="text-slate-400 mt-1">
            Skill: <span className="text-slate-200 font-medium">{profileState.activeSkill}</span>
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          <Badge tone="blue">
            <Calendar size={13} /> {totalWeeks}-week plan
          </Badge>
          <Badge tone="violet">
            <Clock size={13} /> {profileState.hoursPerDay} hr/day
          </Badge>
          <Button variant="secondary" size="sm" onClick={() => setRegenOpen(true)}>
            <RotateCcw size={15} /> Regenerate Plan
          </Button>
        </div>
      </div>

      <DemoBanner>
        This is a demonstration roadmap with sample tasks. When the AI backend is connected, your roadmap will be generated
        from your analyzer results and goals.
      </DemoBanner>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: Flag, label: 'Current Week', value: `Week ${currentWeek} of ${totalWeeks}` },
          { icon: ClipboardCheck, label: 'Tasks Completed', value: `${doneTasks} of ${totalTasks}` },
          { icon: Map, label: 'Overall Progress', value: `${Math.round(roadmapProgress)}%` },
          { icon: FolderKanban, label: 'Project Milestones', value: `${roadmap.flatMap((w) => w.tasks).filter((t) => t.type === 'Project').length} projects` },
        ].map(({ icon: Icon, label, value }) => (
          <Card key={label} className="p-4 sm:p-5" hover>
            <Icon size={18} className="text-electric-400 mb-3" />
            <p className="text-xs text-slate-500">{label}</p>
            <p className="text-sm sm:text-base font-semibold text-white mt-0.5">{value}</p>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader title="Overall Progress" subtitle="Check off tasks below — your progress saves automatically" icon={<Flag size={18} />} />
        <div className="p-5 sm:p-6">
          <ProgressBar value={roadmapProgress} showLabel />
        </div>
      </Card>

      {roadmap.length === 0 ? (
        <Card>
          <EmptyState icon={<Map size={24} />} title="No roadmap yet" description="Run the Skill Analyzer to generate your personalized learning plan." />
        </Card>
      ) : (
        <div className="relative space-y-5">
          {roadmap.map((week, wi) => {
            const weekDone = week.tasks.every((t) => t.done);
            const weekDoneCount = week.tasks.filter((t) => t.done).length;
            const isCurrent = wi === currentWeek - 1;
            return (
              <div key={week.id} className="relative flex gap-4 sm:gap-6">
                <div className="flex flex-col items-center">
                  <span
                    className={`w-10 h-10 shrink-0 rounded-full flex items-center justify-center border-2 font-display text-sm font-bold transition-colors ${
                      weekDone
                        ? 'bg-emerald-500/20 border-emerald-400/60 text-emerald-300'
                        : isCurrent
                          ? 'bg-gradient-primary border-transparent text-white shadow-glow-sm'
                          : 'bg-midnight-200 border-white/15 text-slate-500'
                    }`}
                  >
                    {weekDone ? <CheckCircle2 size={18} /> : week.week}
                  </span>
                  {wi < roadmap.length - 1 && <span className="w-px flex-1 bg-gradient-to-b from-white/15 to-white/[0.04] my-2 min-h-[40px]" />}
                </div>

                <Card className={`flex-1 mb-2 ${isCurrent ? 'border-electric-500/25' : ''}`}>
                  <CardHeader
                    title={`Week ${week.week}: ${week.title}`}
                    subtitle={week.goal}
                    action={
                      <Badge tone={weekDone ? 'green' : isCurrent ? 'violet' : 'neutral'}>
                        {weekDone ? 'Complete' : isCurrent ? 'In progress' : 'Upcoming'}
                      </Badge>
                    }
                  />
                  <div className="p-5 sm:p-6 space-y-2">
                    <p className="text-xs text-slate-500 mb-3">
                      {weekDoneCount} of {week.tasks.length} tasks done
                    </p>
                    {week.tasks.map((task) => {
                      const Icon = taskIcons[task.type];
                      return (
                        <button
                          key={task.id}
                          onClick={() => toggleTask(week.id, task.id)}
                          className={`w-full flex items-center gap-3.5 rounded-xl border px-4 py-3 text-left transition-all duration-200 ${
                            task.done
                              ? 'bg-emerald-500/[0.05] border-emerald-500/20'
                              : 'bg-white/[0.03] border-white/[0.06] hover:border-electric-500/30 hover:bg-white/[0.05]'
                          }`}
                        >
                          {task.done ? <CheckCircle2 size={19} className="text-emerald-400 shrink-0" /> : <Circle size={19} className="text-slate-600 shrink-0" />}
                          <span className="shrink-0 text-slate-400">
                            <Icon size={16} />
                          </span>
                          <span className={`flex-1 text-sm ${task.done ? 'text-slate-500 line-through' : 'text-slate-200'}`}>{task.title}</span>
                          <Badge tone={taskTones[task.type]} className="hidden sm:inline-flex">
                            {task.type}
                          </Badge>
                        </button>
                      );
                    })}
                  </div>
                </Card>
              </div>
            );
          })}
        </div>
      )}

      <Modal open={regenOpen} onClose={() => setRegenOpen(false)} title="Generate a New Roadmap">
        <div className="space-y-4">
          <p className="text-sm text-slate-400 leading-relaxed">
            This replaces your current plan and resets task progress. Generation is demo-mode for now — a real AI roadmap
            arrives with the live backend.
          </p>
          <Field label="Skill to learn">
            <TextInput value={regenSkill} onChange={(e) => setRegenSkill(e.target.value)} placeholder="e.g. React" />
          </Field>
          <Field label={`Plan length: ${regenWeeks} weeks`}>
            <input
              type="range"
              min={2}
              max={8}
              value={regenWeeks}
              onChange={(e) => setRegenWeeks(Number(e.target.value))}
              className="w-full accent-[#8B5CF6] cursor-pointer"
            />
            <div className="flex justify-between text-[11px] text-slate-500 mt-1">
              <span>2 weeks</span>
              <span>8 weeks</span>
            </div>
          </Field>
          <div className="flex justify-end gap-3 pt-1">
            <Button variant="secondary" onClick={() => setRegenOpen(false)}>
              Cancel
            </Button>
            <Button onClick={applyRegeneration}>
              <Sparkles size={15} /> Generate Roadmap
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}

/* =============================================================
   Portfolio Generator
============================================================= */

function Portfolio() {
  const { portfolioProfile, setPortfolioProfile, profileState, setProfileState } = useAppData();
  const [editing, setEditing] = useState(false);
  const [previewing, setPreviewing] = useState(false);
  const [projectModal, setProjectModal] = useState<{ open: boolean; project?: Project }>({ open: false });
  const { showToast } = useToast();

  const saveProfile = (patch: Partial<Profile>) => {
    setPortfolioProfile((p) => ({ ...p, ...patch }));
    showToast('success', 'Profile saved');
  };

  const saveProject = (project: Project) => {
    setProfileState((s) => {
      const exists = s.projects.some((p) => p.id === project.id);
      return {
        ...s,
        projects: exists ? s.projects.map((p) => (p.id === project.id ? project : p)) : [...s.projects, project],
      };
    });
    setProjectModal({ open: false });
    showToast('success', 'Project saved');
  };

  const deleteProject = (id: string) => {
    setProfileState((s) => ({ ...s, projects: s.projects.filter((p) => p.id !== id) }));
    showToast('info', 'Project removed');
  };

  const exportPortfolio = () => {
    const html = buildPortfolioHtml(portfolioProfile, profileState.projects);
    const blob = new Blob([html], { type: 'text/html' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'portfolio.html';
    a.click();
    URL.revokeObjectURL(url);
    showToast('success', 'Portfolio exported as an HTML file');
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">AI Portfolio Generator</h1>
          <p className="text-slate-400 mt-1">Build a professional portfolio and preview it live.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Button variant="secondary" size="sm" onClick={() => setEditing(true)}>
            <Pencil size={15} /> Edit Information
          </Button>
          <Button variant="secondary" size="sm" onClick={() => setPreviewing(true)}>
            <Eye size={15} /> Preview
          </Button>
          <Button size="sm" onClick={exportPortfolio}>
            <Download size={15} /> Export Portfolio
          </Button>
        </div>
      </div>

      <DemoBanner>
        Demo mode: portfolio content is entered by you below and saved in your browser. AI-written summaries will arrive with
        the live AI backend.
      </DemoBanner>

      <div className="grid lg:grid-cols-2 gap-6 items-start">
        <div className="space-y-6">
          <Card>
            <CardHeader
              title="Personal Information"
              subtitle="Shown at the top of your portfolio"
              icon={<User size={18} />}
              action={
                <Button variant="ghost" size="sm" onClick={() => setEditing(true)}>
                  <Pencil size={14} /> Edit
                </Button>
              }
            />
            <div className="p-5 sm:p-6 space-y-2 text-sm">
              <p className="font-display text-lg font-semibold text-white">{portfolioProfile.name || 'Unnamed'}</p>
              <p className="text-electric-300">{portfolioProfile.headline}</p>
              <p className="text-slate-400 leading-relaxed pt-2">{portfolioProfile.about}</p>
              <div className="flex flex-wrap gap-x-5 gap-y-2 pt-3 text-slate-400">
                <span className="flex items-center gap-1.5"><Mail size={14} /> {portfolioProfile.email}</span>
                <span className="flex items-center gap-1.5"><MapPin size={14} /> {portfolioProfile.location}</span>
              </div>
              <div className="flex flex-wrap gap-2 pt-3">
                {portfolioProfile.skills.map((s) => (
                  <Badge key={s} tone="violet">{s}</Badge>
                ))}
              </div>
            </div>
          </Card>

          <Card>
            <CardHeader title="Education & Experience" icon={<GraduationCap size={18} />} />
            <div className="p-5 sm:p-6 space-y-4 text-sm">
              <div>
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-1">Education</p>
                <p className="text-slate-300">{portfolioProfile.education || 'Not added yet'}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-1">Experience</p>
                <p className="text-slate-300">{portfolioProfile.experience || 'Not added yet'}</p>
              </div>
              <div>
                <p className="text-xs font-medium text-slate-500 uppercase tracking-wide mb-1">Links</p>
                <div className="flex flex-wrap gap-2">
                  {portfolioProfile.github && (
                    <a href={portfolioProfile.github} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-skyblue-300 hover:text-skyblue-200 text-sm transition-colors">
                      <Github size={15} /> GitHub
                    </a>
                  )}
                  {portfolioProfile.linkedin && (
                    <a href={portfolioProfile.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-skyblue-300 hover:text-skyblue-200 text-sm transition-colors">
                      <Linkedin size={15} /> LinkedIn
                    </a>
                  )}
                  {portfolioProfile.website && (
                    <a href={portfolioProfile.website} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-skyblue-300 hover:text-skyblue-200 text-sm transition-colors">
                      <Globe size={15} /> Website
                    </a>
                  )}
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <CardHeader
              title="Projects"
              subtitle="Add, edit or remove portfolio projects"
              icon={<Briefcase size={18} />}
              action={
                <Button size="sm" onClick={() => setProjectModal({ open: true })}>
                  <Plus size={15} /> Add Project
                </Button>
              }
            />
            {profileState.projects.length === 0 ? (
              <EmptyState
                icon={<Briefcase size={24} />}
                title="No projects yet"
                description="Add your first project to make your portfolio stand out. Even small practice projects count."
                action={
                  <Button onClick={() => setProjectModal({ open: true })}>
                    <Plus size={16} /> Add Project
                  </Button>
                }
              />
            ) : (
              <div className="divide-y divide-white/[0.05]">
                {profileState.projects.map((p) => (
                  <div key={p.id} className="px-5 sm:px-6 py-4 group">
                    <div className="flex items-start justify-between gap-3">
                      <div className="min-w-0">
                        <div className="flex items-center gap-2.5 flex-wrap">
                          <p className="text-sm font-medium text-white">{p.title}</p>
                          <Badge tone={p.status === 'Completed' ? 'green' : 'amber'}>{p.status}</Badge>
                        </div>
                        <p className="text-xs text-slate-400 mt-1.5 leading-relaxed line-clamp-2">{p.description}</p>
                        <div className="flex flex-wrap gap-1.5 mt-2">
                          {p.skills.map((s) => (
                            <span key={s} className="text-[11px] text-slate-500 bg-white/[0.05] rounded-full px-2 py-0.5">
                              {s}
                            </span>
                          ))}
                        </div>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        {p.link && (
                          <a
                            href={p.link}
                            target="_blank"
                            rel="noreferrer"
                            aria-label={`Open ${p.title}`}
                            className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.06] transition-colors"
                          >
                            <ExternalLink size={15} />
                          </a>
                        )}
                        <button
                          onClick={() => setProjectModal({ open: true, project: p })}
                          aria-label={`Edit ${p.title}`}
                          className="p-2 rounded-lg text-slate-400 hover:text-white hover:bg-white/[0.06] transition-colors"
                        >
                          <Pencil size={15} />
                        </button>
                        <button
                          onClick={() => deleteProject(p.id)}
                          aria-label={`Delete ${p.title}`}
                          className="p-2 rounded-lg text-slate-400 hover:text-red-300 hover:bg-red-500/10 transition-colors"
                        >
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </Card>
        </div>

        <div className="lg:sticky lg:top-8">
          <div className="flex items-center justify-between mb-3">
            <p className="text-sm font-medium text-slate-300 flex items-center gap-2">
              <Eye size={15} className="text-electric-400" /> Live Preview
            </p>
            <Badge tone="green">Updates as you edit</Badge>
          </div>
          <PortfolioPreview profile={portfolioProfile} projects={profileState.projects} />
        </div>
      </div>

      <ProfileModal open={editing} onClose={() => setEditing(false)} profile={portfolioProfile} onSave={saveProfile} />

      {projectModal.open && (
        <ProjectModal
          key={projectModal.project?.id ?? 'new'}
          open={projectModal.open}
          project={projectModal.project}
          onClose={() => setProjectModal({ open: false })}
          onSave={saveProject}
        />
      )}

      <Modal open={previewing} onClose={() => setPreviewing(false)} title="Portfolio Preview" wide>
        <PortfolioPreview profile={portfolioProfile} projects={profileState.projects} />
        <div className="mt-5 flex justify-end gap-3">
          <Button variant="secondary" onClick={() => setPreviewing(false)}>
            Close
          </Button>
          <Button onClick={exportPortfolio}>
            <Download size={16} /> Export Portfolio
          </Button>
        </div>
      </Modal>
    </div>
  );
}

function PortfolioPreview({ profile, projects }: { profile: Profile; projects: Project[] }) {
  return (
    <Card className="overflow-hidden">
      <div className="bg-gradient-primary-soft border-b border-white/[0.06] px-6 py-8">
        <p className="font-display text-xl font-bold text-white">{profile.name}</p>
        <p className="text-sm text-electric-300 mt-1">{profile.headline}</p>
        <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3 text-xs text-slate-400">
          <span className="flex items-center gap-1"><Mail size={12} /> {profile.email}</span>
          <span className="flex items-center gap-1"><MapPin size={12} /> {profile.location}</span>
        </div>
      </div>
      <div className="p-6 space-y-6">
        <section>
          <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">About</h4>
          <p className="text-sm text-slate-300 leading-relaxed">{profile.about}</p>
        </section>
        <section>
          <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2.5">Skills</h4>
          <div className="flex flex-wrap gap-2">
            {profile.skills.length ? (
              profile.skills.map((s) => <Badge key={s} tone="violet">{s}</Badge>)
            ) : (
              <p className="text-sm text-slate-500">No skills added yet.</p>
            )}
          </div>
        </section>
        <section>
          <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-3">Projects</h4>
          {projects.length ? (
            <div className="space-y-3">
              {projects.map((p) => (
                <div key={p.id} className="rounded-xl border border-white/[0.06] bg-white/[0.03] p-4">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-medium text-white">{p.title}</p>
                    <Badge tone={p.status === 'Completed' ? 'green' : 'amber'}>{p.status}</Badge>
                  </div>
                  <p className="text-xs text-slate-400 mt-1.5 leading-relaxed">{p.description}</p>
                  <p className="text-[11px] text-slate-500 mt-2">{p.skills.join(' • ')}</p>
                </div>
              ))}
            </div>
          ) : (
            <p className="text-sm text-slate-500">No projects yet — add one to complete your portfolio.</p>
          )}
        </section>
        <section>
          <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Education</h4>
          <p className="text-sm text-slate-300">{profile.education}</p>
        </section>
        <section>
          <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Experience</h4>
          <p className="text-sm text-slate-300">{profile.experience}</p>
        </section>
        <section className="flex flex-wrap gap-3 pt-2 border-t border-white/[0.06]">
          {profile.github && (
            <a href={profile.github} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-xs text-skyblue-300 hover:text-skyblue-200 transition-colors">
              <Github size={14} /> GitHub
            </a>
          )}
          {profile.linkedin && (
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-xs text-skyblue-300 hover:text-skyblue-200 transition-colors">
              <Linkedin size={14} /> LinkedIn
            </a>
          )}
          {profile.website && (
            <a href={profile.website} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 text-xs text-skyblue-300 hover:text-skyblue-200 transition-colors">
              <Globe size={14} /> Website
            </a>
          )}
        </section>
      </div>
    </Card>
  );
}

function ProfileModal({
  open,
  onClose,
  profile,
  onSave,
}: {
  open: boolean;
  onClose: () => void;
  profile: Profile;
  onSave: (patch: Partial<Profile>) => void;
}) {
  const [draft, setDraft] = useState(profile);
  const set = (patch: Partial<Profile>) => setDraft((d) => ({ ...d, ...patch }));

  return (
    <Modal open={open} onClose={onClose} title="Edit Portfolio Information" wide>
      <div className="space-y-4">
        <div className="grid sm:grid-cols-2 gap-4">
          <Field label="Full name">
            <TextInput value={draft.name} onChange={(e) => set({ name: e.target.value })} />
          </Field>
          <Field label="Location">
            <TextInput value={draft.location} onChange={(e) => set({ location: e.target.value })} />
          </Field>
        </div>
        <Field label="Professional headline">
          <TextInput value={draft.headline} onChange={(e) => set({ headline: e.target.value })} placeholder="e.g. Aspiring Frontend Developer" />
        </Field>
        <Field label="About you">
          <TextArea value={draft.about} onChange={(e) => set({ about: e.target.value })} />
        </Field>
        <Field label="Skills" hint="Press Enter or comma to add">
          <TagInput tags={draft.skills} onChange={(skills) => set({ skills })} placeholder="Add a skill…" />
        </Field>
        <Field label="Email">
          <TextInput type="email" value={draft.email} onChange={(e) => set({ email: e.target.value })} />
        </Field>
        <Field label="Education">
          <TextInput value={draft.education} onChange={(e) => set({ education: e.target.value })} />
        </Field>
        <Field label="Experience">
          <TextArea value={draft.experience} onChange={(e) => set({ experience: e.target.value })} rows={2} />
        </Field>
        <div className="grid sm:grid-cols-3 gap-4">
          <Field label="GitHub">
            <TextInput value={draft.github} onChange={(e) => set({ github: e.target.value })} placeholder="https://github.com/…" />
          </Field>
          <Field label="LinkedIn">
            <TextInput value={draft.linkedin} onChange={(e) => set({ linkedin: e.target.value })} placeholder="https://linkedin.com/in/…" />
          </Field>
          <Field label="Website">
            <TextInput value={draft.website} onChange={(e) => set({ website: e.target.value })} placeholder="https://…" />
          </Field>
        </div>
        <div className="flex justify-end gap-3 pt-2">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button
            onClick={() => {
              onSave(draft);
              onClose();
            }}
          >
            Save Changes
          </Button>
        </div>
      </div>
    </Modal>
  );
}

function ProjectModal({
  open,
  project,
  onClose,
  onSave,
}: {
  open: boolean;
  project?: Project;
  onClose: () => void;
  onSave: (p: Project) => void;
}) {
  const [draft, setDraft] = useState<Project>(
    project ?? { id: `p-${Date.now()}`, title: '', description: '', skills: [], link: '', status: 'In Progress' }
  );
  const [error, setError] = useState('');

  const save = () => {
    if (!draft.title.trim()) {
      setError('Please give your project a title.');
      return;
    }
    onSave({ ...draft, title: draft.title.trim() });
  };

  return (
    <Modal open={open} onClose={onClose} title={project ? 'Edit Project' : 'Add Project'}>
      <div className="space-y-4">
        <Field label="Project title">
          <TextInput value={draft.title} onChange={(e) => setDraft({ ...draft, title: e.target.value })} placeholder="e.g. Campus Events Dashboard" />
        </Field>
        <Field label="Description" hint="What does it do? What did you build or learn?">
          <TextArea
            value={draft.description}
            onChange={(e) => setDraft({ ...draft, description: e.target.value })}
            placeholder="A short description of the project and your role in it…"
          />
        </Field>
        <Field label="Skills used" hint="Press Enter or comma to add">
          <TagInput tags={draft.skills} onChange={(skills) => setDraft({ ...draft, skills })} placeholder="e.g. React…" />
        </Field>
        <Field label="Project link" hint="GitHub repo or live demo (optional)">
          <TextInput value={draft.link} onChange={(e) => setDraft({ ...draft, link: e.target.value })} placeholder="https://github.com/…" />
        </Field>
        <Field label="Status">
          <select
            value={draft.status}
            onChange={(e) => setDraft({ ...draft, status: e.target.value as Project['status'] })}
            className="w-full bg-midnight-50 border border-white/10 rounded-xl px-4 py-2.5 text-sm text-slate-100 focus:outline-none focus:border-electric-500/60 focus:ring-2 focus:ring-electric-500/20"
          >
            <option>In Progress</option>
            <option>Completed</option>
          </select>
        </Field>

        {error && <p className="text-sm text-red-300 bg-red-500/10 border border-red-500/25 rounded-xl px-4 py-3">{error}</p>}

        <div className="flex justify-end gap-3 pt-1">
          <Button variant="secondary" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={save}>
            <Sparkles size={15} /> Save Project
          </Button>
        </div>
      </div>
    </Modal>
  );
}

function buildPortfolioHtml(profile: Profile, projects: Project[]): string {
  const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8" />
<meta name="viewport" content="width=device-width, initial-scale=1.0" />
<title>${esc(profile.name)} — Portfolio</title>
<style>
  body { font-family: system-ui, sans-serif; background: #f8fafc; color: #1e293b; margin: 0; line-height: 1.6; }
  main { max-width: 720px; margin: 0 auto; padding: 48px 24px; }
  header { border-bottom: 3px solid #7c3aed; padding-bottom: 24px; margin-bottom: 32px; }
  h1 { margin: 0; color: #0f172a; }
  h2 { font-size: 1rem; text-transform: uppercase; letter-spacing: 0.08em; color: #64748b; margin: 32px 0 12px; }
  .headline { color: #7c3aed; margin: 4px 0 0; }
  .meta { color: #64748b; font-size: 0.9rem; margin-top: 8px; }
  .tags span { display: inline-block; background: #ede9fe; color: #5b21b6; border-radius: 999px; padding: 2px 12px; font-size: 0.8rem; margin: 0 6px 6px 0; }
  .project { border: 1px solid #e2e8f0; border-radius: 12px; padding: 16px; margin-bottom: 12px; }
  .project h3 { margin: 0 0 6px; font-size: 1rem; }
  .muted { color: #64748b; font-size: 0.85rem; }
  a { color: #7c3aed; }
</style>
</head>
<body>
<main>
  <header>
    <h1>${esc(profile.name)}</h1>
    <p class="headline">${esc(profile.headline)}</p>
    <p class="meta">${esc(profile.email)} · ${esc(profile.location)}</p>
  </header>
  <h2>About</h2>
  <p>${esc(profile.about)}</p>
  <h2>Skills</h2>
  <p class="tags">${profile.skills.map((s) => `<span>${esc(s)}</span>`).join('')}</p>
  <h2>Projects</h2>
  ${
    projects.length
      ? projects
          .map(
            (p) => `<div class="project"><h3>${esc(p.title)}</h3><p>${esc(p.description)}</p>
            ${p.link ? `<a href="${esc(p.link)}">View project</a>` : ''}
            <p class="muted">${esc(p.skills.join(' • '))}</p></div>`
          )
          .join('')
      : '<p class="muted">No projects yet.</p>'
  }
  <h2>Education</h2>
  <p>${esc(profile.education)}</p>
  <h2>Experience</h2>
  <p>${esc(profile.experience)}</p>
  <h2>Links</h2>
  <p>
    ${profile.github ? `<a href="${esc(profile.github)}">GitHub</a> · ` : ''}
    ${profile.linkedin ? `<a href="${esc(profile.linkedin)}">LinkedIn</a> · ` : ''}
    ${profile.website ? `<a href="${esc(profile.website)}">Website</a>` : ''}
  </p>
  <p class="muted">Generated with SkillBridge AI (demo).</p>
</main>
</body>
</html>`;
}

/* =============================================================
   Settings
============================================================= */

function Settings() {
  const { profileState, setProfileState } = useAppData();
  const { showToast } = useToast();
  const [name, setName] = useState(profileState.name);
  const [goal, setGoal] = useState(profileState.goal);
  const [level, setLevel] = useState(profileState.level);
  const [hoursPerDay, setHoursPerDay] = useState(profileState.hoursPerDay);

  const save = () => {
    setProfileState((s) => ({ ...s, name: name.trim() || s.name, goal: goal.trim() || s.goal, level, hoursPerDay }));
    showToast('success', 'Settings saved');
  };

  const resetAll = () => {
    localStorage.removeItem('sb:profile-state');
    localStorage.removeItem('sb:roadmap');
    localStorage.removeItem('sb:portfolio-profile');
    showToast('info', 'All data reset to demo defaults — reloading…');
    setTimeout(() => window.location.reload(), 800);
  };

  return (
    <div className="space-y-6 animate-fade-in max-w-2xl">
      <div>
        <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">Settings</h1>
        <p className="text-slate-400 mt-1">Personalize your profile and manage your demo data.</p>
      </div>

      <Card>
        <CardHeader title="Your Profile" subtitle="Shown on your dashboard" icon={<User size={18} />} />
        <div className="p-5 sm:p-6 space-y-5">
          <Field label="Your name">
            <TextInput value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Alex Kim" />
          </Field>
          <Field label="Current learning goal">
            <TextInput value={goal} onChange={(e) => setGoal(e.target.value)} placeholder="e.g. Become a data analyst" />
          </Field>
          <div className="grid sm:grid-cols-2 gap-4">
            <Field label="Skill level">
              <Select value={level} onChange={(e) => setLevel(e.target.value)}>
                <option>Complete beginner</option>
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </Select>
            </Field>
            <Field label={`Daily study time: ${hoursPerDay} hour${hoursPerDay > 1 ? 's' : ''}`}>
              <input
                type="range"
                min={1}
                max={6}
                value={hoursPerDay}
                onChange={(e) => setHoursPerDay(Number(e.target.value))}
                className="w-full accent-[#8B5CF6] cursor-pointer"
              />
              <div className="flex justify-between text-[11px] text-slate-500 mt-1">
                <span>1h</span>
                <span>6h</span>
              </div>
            </Field>
          </div>
          <Button onClick={save}>Save Changes</Button>
        </div>
      </Card>

      <Card>
        <CardHeader title="Demo Data" subtitle="Everything is stored in this browser only" icon={<Info size={18} />} />
        <div className="p-5 sm:p-6">
          <p className="text-sm text-slate-400 leading-relaxed mb-4">
            Resetting erases your profile edits, roadmap progress and portfolio projects, and restores the original demo
            data. This cannot be undone.
          </p>
          <Button variant="danger" onClick={resetAll}>
            <Trash2 size={15} /> Reset All Demo Data
          </Button>
        </div>
      </Card>
    </div>
  );
}

/* =============================================================
   404
============================================================= */

function NotFound() {
  return (
    <div className="min-h-screen flex flex-col items-center justify-center text-center px-4">
      <p className="font-display text-7xl font-bold bg-gradient-text bg-clip-text text-transparent">404</p>
      <h1 className="mt-4 font-display text-2xl font-bold text-white">Page not found</h1>
      <p className="mt-2 text-slate-400 max-w-sm">The page you’re looking for doesn’t exist or has moved.</p>
      <div className="mt-8 flex gap-3">
        <LinkButton to="/">Back to Home</LinkButton>
        <LinkButton to="/dashboard" variant="secondary">Go to Dashboard</LinkButton>
      </div>
    </div>
  );
}

/* =============================================================
   App & routing
============================================================= */

export default function App() {
  return (
    <ToastProvider>
      <BrowserRouter>
        <Routes>
          <Route
            path="/"
            element={
              <>
                <LandingNav />
                <Landing />
                <LandingFooter />
              </>
            }
          />
          <Route element={<AppLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/analyzer" element={<Analyzer />} />
            <Route path="/roadmap" element={<Roadmap />} />
            <Route path="/portfolio" element={<Portfolio />} />
            <Route path="/settings" element={<Settings />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </ToastProvider>
  );
}
