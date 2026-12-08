import { ArrowRight, Sparkles, Compass, Zap, Target, CheckCircle2, Play } from 'lucide-react';
import { LinkButton } from '@/components/ui/Button';
import Card from '@/components/ui/Card';
import Badge from '@/components/ui/Badge';
import { ProgressBar } from '@/components/ui/ProgressBar';
import FeatureIcon from '@/components/FeatureIcon';
import { features, steps, benefits } from '@/data/content';

function ProductPreview() {
  return (
    <div className="relative">
      <div className="absolute -inset-6 bg-gradient-primary-soft blur-3xl rounded-full opacity-60 pointer-events-none" />
      <Card className="relative overflow-hidden bg-gradient-surface">
        {/* Fake window chrome */}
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
                  <div
                    className={`w-full rounded-md ${i === 3 ? 'bg-gradient-primary' : 'bg-white/[0.08]'}`}
                    style={{ height: `${h}%` }}
                  />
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

export default function Landing() {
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
              Your Skills. Your Future.{' '}
              <span className="text-gradient">Your Bridge to Success.</span>
            </h1>
            <p className="mt-6 text-lg text-slate-400 leading-relaxed max-w-2xl mx-auto animate-fade-in-up">
              SkillBridge AI helps students discover their strengths, learn the career skills
              that actually matter, and turn what they build into a portfolio that opens doors.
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
            <p className="mt-5 text-xs text-slate-500">
              Free demo — no sign-up required
            </p>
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
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Four tools, one journey
            </h2>
            <p className="mt-4 text-slate-400 text-lg">
              Everything you need to go from “where do I start?” to a portfolio you’re proud of.
            </p>
          </div>
          <div className="grid sm:grid-cols-2 gap-5 lg:gap-6">
            {features.map((f) => (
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
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
              How it works
            </h2>
            <p className="mt-4 text-slate-400 text-lg">Three steps from confusion to clarity.</p>
          </div>
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {steps.map((s, i) => (
              <div key={s.number} className="relative">
                {i < steps.length - 1 && (
                  <div className="hidden md:block absolute top-8 left-full w-full h-px bg-gradient-to-r from-electric-500/40 to-transparent translate-x-0" style={{ width: '2rem' }} />
                )}
                <div className="flex items-start gap-4">
                  <span className="font-display text-4xl font-bold bg-gradient-text bg-clip-text text-transparent">
                    {s.number}
                  </span>
                </div>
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
            <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
              Why students choose SkillBridge
            </h2>
            <p className="mt-4 text-slate-400 text-lg leading-relaxed">
              Most career advice is generic. SkillBridge builds a plan around you — your
              interests, your schedule and your goals.
            </p>
            <div className="mt-8">
              <LinkButton to="/analyzer" size="lg">
                Start Exploring Free <ArrowRight size={18} />
              </LinkButton>
            </div>
          </div>
          <ul className="space-y-4">
            {benefits.map((b) => (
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
              style={{
                background:
                  'radial-gradient(400px circle at 50% 0%, rgba(139,92,246,0.15), transparent 70%)',
              }}
            />
            <div className="relative">
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-white tracking-tight">
                Your future self will thank you
              </h2>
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
