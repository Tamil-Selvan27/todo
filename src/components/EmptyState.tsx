import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';

export default function EmptyState() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card flex flex-col items-center justify-center gap-6 rounded-[2rem] border border-white/10 p-12 text-center shadow-soft"
    >
      <div className="flex h-24 w-24 items-center justify-center rounded-full bg-fuchsia-500/10 text-fuchsia-200 shadow-glow">
        <Sparkles className="h-10 w-10" />
      </div>
      <div className="space-y-4">
        <h2 className="text-3xl font-semibold text-white">Your dashboard is clear</h2>
        <p className="max-w-xl text-sm leading-7 text-slate-300">Create your first task, set a priority, and watch your workflow glow. Everything you complete will stay saved automatically.</p>
      </div>
      <div className="grid gap-2 text-left text-sm text-slate-400 sm:grid-cols-2">
        <p>• Add tasks with deadlines and priorities</p>
        <p>• Reorder with drag and drop</p>
        <p>• Filter active and completed tasks</p>
        <p>• Enjoy subtle animations and dark theme</p>
      </div>
    </motion.div>
  );
}
