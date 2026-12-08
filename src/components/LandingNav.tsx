import { Link } from 'react-router-dom';
import { ArrowRight, CheckCircle2, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { LinkButton } from './ui/Button';
import Logo from './Logo';

const links = [
  { to: '#features', label: 'Features' },
  { to: '#how-it-works', label: 'How It Works' },
  { to: '#benefits', label: 'Benefits' },
];

export default function LandingNav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-40 transition-all duration-300 ${
        scrolled ? 'bg-midnight/90 backdrop-blur-lg border-b border-white/[0.06]' : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <Link to="/" aria-label="SkillBridge AI home" onClick={() => setOpen(false)}>
          <Logo />
        </Link>

        <div className="hidden md:flex items-center gap-8">
          {links.map((l) => (
            <a
              key={l.to}
              href={l.to}
              className="text-sm text-slate-300 hover:text-white transition-colors"
            >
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
          {links.map((l) => (
            <a
              key={l.to}
              href={l.to}
              onClick={() => setOpen(false)}
              className="px-3 py-2.5 rounded-lg text-sm text-slate-300 hover:text-white hover:bg-white/[0.06] transition-colors"
            >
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

export function LandingFooter() {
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
