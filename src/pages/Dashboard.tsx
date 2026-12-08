import { Link } from 'react-router-dom';
import {
  Sparkles,
  Map,
  Briefcase,
  Flame,
  Clock,
  Target,
  ArrowRight,
  ChevronRight,
  Trophy,
} from 'lucide-react';
import Card, { CardHeader } from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { LinkButton } from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { EmptyState, DemoBanner } from '@/components/ui/EmptyState';
import { useAppData } from '@/services/appData';
import { recommendedSkills } from '@/data/dashboard';

const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function Dashboard() {
  const { profileState, roadmap, roadmapProgress } = useAppData();
  const weeklyMax = Math.max(...profileState.weeklyActivity, 1);
  const nextTask = roadmap.flatMap((w) => w.tasks).find((t) => !t.done);

  return (
    <div className="space-y-6 animate-fade-in">
      <DemoBanner>
        You’re viewing the demo experience with sample student data — everything on this page is
        editable and saved in your browser.
      </DemoBanner>

      {/* Welcome + profile summary */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">
            Welcome back, {profileState.projects.length ? 'Amara' : 'Student'}
          </h1>
          <p className="text-slate-400 mt-1">Here’s your learning journey at a glance.</p>
        </div>
        <Badge tone="violet" className="self-start sm:self-auto">
          <Flame size={13} /> 12-day streak
        </Badge>
      </div>

      {/* Stats row */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: Target, label: 'Current Goal', value: 'Frontend Dev' },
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
        {/* Left column */}
        <div className="lg:col-span-2 space-y-6">
          {/* Skill progress */}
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

          {/* Weekly activity */}
          <Card>
            <CardHeader
              title="Weekly Learning Activity"
              subtitle="Minutes practiced each day (this week)"
              icon={<Clock size={18} />}
            />
            <div className="p-5 sm:p-6">
              <div className="flex items-end gap-2 sm:gap-3 h-36">
                {profileState.weeklyActivity.map((v, i) => (
                  <div key={i} className="flex-1 flex flex-col items-center gap-2">
                    <div className="w-full flex-1 flex items-end">
                      <div
                        className={`w-full rounded-lg transition-all duration-500 ${
                          v === weeklyMax ? 'bg-gradient-primary' : 'bg-white/[0.09] hover:bg-white/[0.15]'
                        }`}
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
                <span className="text-slate-300 font-medium">
                  {profileState.weeklyActivity.reduce((a, b) => a + b, 0)} minutes
                </span>
              </p>
            </div>
          </Card>

          {/* Recent projects */}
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
                  <Link
                    key={p.id}
                    to="/portfolio"
                    className="flex items-center justify-between gap-4 px-5 sm:px-6 py-4 hover:bg-white/[0.03] transition-colors group"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-medium text-white truncate">{p.title}</p>
                      <p className="text-xs text-slate-500 mt-0.5 truncate">
                        {p.skills.join(' • ')}
                      </p>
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

        {/* Right column */}
        <div className="space-y-6">
          {/* Roadmap preview */}
          <Card>
            <CardHeader title="Learning Roadmap" subtitle="Week 4 of 5 in progress" icon={<Map size={18} />} />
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

          {/* Recommended skills */}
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

          {/* Quick access */}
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
