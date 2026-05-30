import { motion } from 'framer-motion';
import { LayoutDashboard, Sparkles, UserCircle2, Trophy, RefreshCcw } from 'lucide-react';

interface SidebarProps {
  total: number;
  completed: number;
  pending: number;
  onReset: () => void;
}

export default function Sidebar({ total, completed, pending, onReset }: SidebarProps) {
  return (
    <motion.aside
      initial={{ opacity: 0, x: -40 }}
      animate={{ opacity: 1, x: 0 }}
      className="space-y-6 rounded-[2.5rem] border border-white/10 bg-white/5 p-6 shadow-soft backdrop-blur-xl"
    >
      <div className="rounded-3xl border border-white/10 bg-slate-950/50 p-5 shadow-soft">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-3xl bg-gradient-to-br from-rose-500 to-fuchsia-500 text-white shadow-glow">
            <UserCircle2 className="h-7 w-7" />
          </div>
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-fuchsia-200/80">Focus mode</p>
            <h2 className="text-xl font-semibold text-white">Avery Nova</h2>
            <p className="text-sm text-slate-400">Premium workspace identity</p>
          </div>
        </div>
      </div>

      <div className="space-y-4 rounded-3xl border border-white/10 bg-slate-950/70 p-5 shadow-soft">
        <div className="flex items-center justify-between gap-3">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Productivity</p>
            <h3 className="mt-1 text-2xl font-semibold text-white">Task flow</h3>
          </div>
          <div className="rounded-2xl bg-fuchsia-500/10 px-3 py-2 text-xs uppercase tracking-[0.24em] text-fuchsia-300">Live</div>
        </div>
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-3xl border border-white/10 bg-white/5 p-4 text-center">
            <p className="text-sm text-slate-400">Total</p>
            <p className="mt-2 text-2xl font-semibold text-white">{total}</p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-4 text-center">
            <p className="text-sm text-slate-400">Completed</p>
            <p className="mt-2 text-2xl font-semibold text-fuchsia-300">{completed}</p>
          </div>
          <div className="rounded-3xl border border-white/10 bg-white/5 p-4 text-center">
            <p className="text-sm text-slate-400">Pending</p>
            <p className="mt-2 text-2xl font-semibold text-rose-300">{pending}</p>
          </div>
        </div>
      </div>

      <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-5 shadow-soft">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Daily goal</p>
            <h3 className="mt-1 text-xl font-semibold text-white">Stay ahead</h3>
          </div>
          <Sparkles className="h-6 w-6 text-fuchsia-300" />
        </div>
        <div className="mt-5 h-2 rounded-full bg-white/5">
          <div className="h-2 w-3/4 rounded-full bg-gradient-to-r from-fuchsia-400 via-rose-400 to-fuchsia-500" />
        </div>
        <p className="mt-4 text-sm text-slate-400">You’re on track to complete more than 75% of today’s tasks.</p>
      </div>

      <div className="rounded-3xl border border-white/10 bg-slate-950/70 p-5 shadow-soft">
        <div className="flex items-center justify-between gap-3">
          <p className="text-sm uppercase tracking-[0.24em] text-slate-400">Reminder</p>
          <button
            type="button"
            onClick={onReset}
            className="inline-flex items-center gap-2 rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-200 transition hover:border-fuchsia-300 hover:text-white"
          >
            <RefreshCcw className="h-4 w-4" /> Reset view
          </button>
        </div>
        <p className="mt-4 text-sm leading-6 text-slate-300">Keep momentum by clearing completed tasks and scheduling the next milestone.</p>
      </div>
    </motion.aside>
  );
}
