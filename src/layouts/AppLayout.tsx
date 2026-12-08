import { useState } from 'react';
import { NavLink, Outlet, useLocation } from 'react-router-dom';
import { LayoutDashboard, Sparkles, Map, Briefcase, Menu, X, ArrowLeft, Info } from 'lucide-react';
import Logo from '@/components/Logo';

const nav = [
  { to: '/dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { to: '/analyzer', label: 'Skill Analyzer', icon: Sparkles },
  { to: '/roadmap', label: 'Learning Roadmap', icon: Map },
  { to: '/portfolio', label: 'Portfolio Builder', icon: Briefcase },
];

export default function AppLayout() {
  const [open, setOpen] = useState(false);
  const location = useLocation();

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
        {nav.map(({ to, label, icon: Icon }) => (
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
            <Icon size={18} className={location.pathname === to ? 'text-electric-400' : ''} />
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
        <a
          href="/"
          className="mt-3 flex items-center gap-2 px-3.5 py-2 rounded-xl text-sm text-slate-400 hover:text-white hover:bg-white/[0.05] transition-colors"
        >
          <ArrowLeft size={16} /> Back to home
        </a>
      </div>
    </>
  );

  return (
    <div className="min-h-screen flex">
      {/* Desktop sidebar */}
      <aside className="hidden lg:flex flex-col w-64 shrink-0 border-r border-white/[0.06] bg-midnight-50/60 fixed inset-y-0">
        {navContent}
      </aside>

      {/* Mobile drawer */}
      {open && (
        <div className="lg:hidden fixed inset-0 z-50">
          <div className="absolute inset-0 bg-black/70 backdrop-blur-sm" onClick={() => setOpen(false)} />
          <aside className="absolute inset-y-0 left-0 w-72 bg-midnight-100 border-r border-white/[0.06] flex flex-col animate-slide-in">
            {navContent}
          </aside>
        </div>
      )}

      <div className="flex-1 lg:ml-64 min-w-0">
        {/* Mobile top bar */}
        <div className="lg:hidden sticky top-0 z-30 flex items-center justify-between h-16 px-4 bg-midnight/90 backdrop-blur-lg border-b border-white/[0.06]">
          <Logo />
          <button
            className="p-2 rounded-lg text-slate-300 hover:text-white hover:bg-white/[0.06]"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
          >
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
