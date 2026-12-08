import { CheckCircle2, Circle, Map, BookOpen, Hammer, FolderKanban, ClipboardCheck, Calendar, Clock, Flag } from 'lucide-react';
import Card, { CardHeader } from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import Button from '@/components/ui/Button';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { DemoBanner, EmptyState } from '@/components/ui/EmptyState';
import { useAppData, RoadmapTask } from '@/services/appData';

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

export default function Roadmap() {
  const { roadmap, toggleTask, roadmapProgress, profileState } = useAppData();
  const totalTasks = roadmap.flatMap((w) => w.tasks).length;
  const doneTasks = roadmap.flatMap((w) => w.tasks).filter((t) => t.done).length;
  const totalWeeks = roadmap.length;
  const currentWeek = Math.min(
    totalWeeks,
    roadmap.findIndex((w) => w.tasks.some((t) => !t.done)) + 1 || totalWeeks
  );

  return (
    <div className="space-y-6 animate-fade-in">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-2xl sm:text-3xl font-bold text-white">Learning Roadmap</h1>
          <p className="text-slate-400 mt-1">
            Skill: <span className="text-slate-200 font-medium">Frontend Web Development</span>
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Badge tone="blue">
            <Calendar size={13} /> 5-week plan
          </Badge>
          <Badge tone="violet">
            <Clock size={13} /> {profileState.hoursPerDay} hr/day
          </Badge>
        </div>
      </div>

      <DemoBanner>
        This is a demonstration roadmap with sample tasks. When the AI backend is connected, your
        roadmap will be generated from your analyzer results and goals.
      </DemoBanner>

      {/* Summary */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        {[
          { icon: Flag, label: 'Current Week', value: `Week ${currentWeek} of ${totalWeeks}` },
          { icon: ClipboardCheck, label: 'Tasks Completed', value: `${doneTasks} of ${totalTasks}` },
          { icon: Map, label: 'Overall Progress', value: `${Math.round(roadmapProgress)}%` },
          { icon: FolderKanban, label: 'Project Milestones', value: '3 projects' },
        ].map(({ icon: Icon, label, value }) => (
          <Card key={label} className="p-4 sm:p-5" hover>
            <Icon size={18} className="text-electric-400 mb-3" />
            <p className="text-xs text-slate-500">{label}</p>
            <p className="text-sm sm:text-base font-semibold text-white mt-0.5">{value}</p>
          </Card>
        ))}
      </div>

      <Card>
        <CardHeader
          title="Overall Progress"
          subtitle="Check off tasks below — your progress saves automatically"
          icon={<Flag size={18} />}
        />
        <div className="p-5 sm:p-6">
          <ProgressBar value={roadmapProgress} showLabel />
        </div>
      </Card>

      {/* Timeline */}
      {roadmap.length === 0 ? (
        <Card>
          <EmptyState
            icon={<Map size={24} />}
            title="No roadmap yet"
            description="Run the Skill Analyzer to generate your personalized learning plan."
          />
        </Card>
      ) : (
        <div className="relative space-y-5">
          {roadmap.map((week, wi) => {
            const weekDone = week.tasks.every((t) => t.done);
            const weekDoneCount = week.tasks.filter((t) => t.done).length;
            const isCurrent = wi === currentWeek - 1;
            return (
              <div key={week.id} className="relative flex gap-4 sm:gap-6">
                {/* Timeline rail */}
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
                  {wi < roadmap.length - 1 && (
                    <span className="w-px flex-1 bg-gradient-to-b from-white/15 to-white/[0.04] my-2 min-h-[40px]" />
                  )}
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
                    {week.tasks.map((task: RoadmapTask) => {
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
                          {task.done ? (
                            <CheckCircle2 size={19} className="text-emerald-400 shrink-0" />
                          ) : (
                            <Circle size={19} className="text-slate-600 shrink-0" />
                          )}
                          <span className="shrink-0 text-slate-400">
                            <Icon size={16} />
                          </span>
                          <span
                            className={`flex-1 text-sm ${
                              task.done ? 'text-slate-500 line-through' : 'text-slate-200'
                            }`}
                          >
                            {task.title}
                          </span>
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
    </div>
  );
}
