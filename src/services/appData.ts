import { useLocalStorage } from '@/hooks/useLocalStorage';

export interface Project {
  id: string;
  title: string;
  description: string;
  skills: string[];
  link: string;
  status: 'In Progress' | 'Completed';
}

export interface Profile {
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

export interface RoadmapTask {
  id: string;
  title: string;
  type: 'Learn' | 'Practice' | 'Project' | 'Review';
  done: boolean;
}

export interface RoadmapWeek {
  id: string;
  week: number;
  title: string;
  goal: string;
  tasks: RoadmapTask[];
}

export interface ProfileState {
  goal: string;
  level: string;
  hoursPerDay: number;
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
  goal: 'Become a job-ready Frontend Developer',
  level: 'Beginner',
  hoursPerDay: 2,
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

export function useAppData() {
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

export function createDefaultRoadmap(): RoadmapWeek[] {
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
