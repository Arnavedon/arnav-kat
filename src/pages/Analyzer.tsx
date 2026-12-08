import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Sparkles, ArrowRight, RotateCcw, Clock, TrendingUp, ListChecks } from 'lucide-react';
import Card, { CardHeader } from '@/components/ui/Card';
import Button from '@/components/ui/Button';
import Badge from '@/components/ui/Badge';
import { Field, Select, TagInput, TextArea } from '@/components/ui/Input';
import { EmptyState, DemoBanner } from '@/components/ui/EmptyState';
import { ProgressBar } from '@/components/ui/ProgressBar';
import { useToast } from '@/components/ui/Toast';
import { aiService, AnalyzerInput } from '@/services/aiService';
import { SkillRecommendation, difficultyTone } from '@/data/skills';

const emptyInput: AnalyzerInput = {
  interests: '',
  level: 'Beginner',
  careerGoals: '',
  hoursPerDay: 1,
  learningStyle: 'Hands-on projects',
  existingSkills: [],
};

export default function Analyzer() {
  const [form, setForm] = useState<AnalyzerInput>(emptyInput);
  const [results, setResults] = useState<SkillRecommendation[] | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { showToast } = useToast();
  const navigate = useNavigate();

  const set = <K extends keyof AnalyzerInput>(key: K, value: AnalyzerInput[K]) =>
    setForm((f) => ({ ...f, [key]: value }));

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
        <p className="text-slate-400 mt-1">
          Tell us about yourself and discover which career skills are worth your time.
        </p>
      </div>

      <DemoBanner>
        Demo preview: results are generated from curated sample data — no real AI analysis yet. A
        live AI backend (e.g. NVIDIA NIM) will replace this once connected.
      </DemoBanner>

      <div className="grid lg:grid-cols-2 gap-6 items-start">
        {/* Form */}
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
              <TagInput
                tags={form.existingSkills}
                onChange={(tags) => set('existingSkills', tags)}
                placeholder="e.g. HTML, Python…"
              />
            </Field>

            {error && (
              <p className="text-sm text-red-300 bg-red-500/10 border border-red-500/25 rounded-xl px-4 py-3">
                {error}
              </p>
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

        {/* Results */}
        <div id="results" className="space-y-4 scroll-mt-24">
          {loading && (
            <Card className="p-6 space-y-4">
              {['Loading…', 'Loading…', 'Loading…'].map((_, i) => (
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
              <Card key={r.name} hover className="p-5 sm:p-6 animate-fade-in-up" >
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
              </Card>
            ))}

          {results && (
            <Button
              variant="secondary"
              className="w-full"
              size="lg"
              onClick={() => navigate('/roadmap')}
            >
              Continue to Your Learning Roadmap <ArrowRight size={17} />
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}