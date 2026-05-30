import { motion } from 'framer-motion';
import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import { CheckCircle2, Circle, Trash2 } from 'lucide-react';
import type { Todo } from '../types/todo';
import { priorityStyles } from '../utils/priority';

interface TodoCardProps {
  todo: Todo;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
  onEdit: (todo: Todo) => void;
}

export default function TodoCard({ todo, onToggle, onDelete, onEdit }: TodoCardProps) {
  const { attributes, listeners, setNodeRef, transform, transition } = useSortable({ id: todo.id });
  const style = {
    transform: CSS.Transform.toString(transform),
    transition,
  };

  return (
    <motion.div
      ref={setNodeRef}
      style={style}
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -16 }}
      className="glass-card relative overflow-hidden rounded-3xl border border-white/10 p-5 shadow-soft transition hover:-translate-y-1 hover:shadow-glow"
    >
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-fuchsia-400 via-rose-500 to-fuchsia-500 opacity-70" />
      <div className="relative flex items-start gap-4">
        <button
          onClick={() => onToggle(todo.id)}
          className="grid h-11 w-11 place-items-center rounded-2xl border border-white/10 bg-slate-950/60 text-fuchsia-300 transition hover:border-fuchsia-300 hover:text-white"
          aria-label={todo.completed ? 'Mark undo' : 'Mark complete'}
        >
          {todo.completed ? <CheckCircle2 className="h-5 w-5" /> : <Circle className="h-5 w-5" />}
        </button>

        <div className="min-w-0 flex-1 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h3 className={`text-lg font-semibold ${todo.completed ? 'text-slate-400 line-through' : 'text-white'}`}>
                {todo.title}
              </h3>
              <p className="mt-1 text-sm text-slate-400">Due {todo.dueDate}</p>
            </div>
            <div className="flex items-center gap-2">
              <span className={`inline-flex rounded-full bg-gradient-to-r ${priorityStyles[todo.priority]} px-3 py-1 text-xs font-semibold text-white shadow-lg shadow-fuchsia-500/10`}>
                {todo.priority}
              </span>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 text-sm text-slate-400">
            <span>{todo.completed ? 'Completed' : 'Open'}</span>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => onEdit(todo)}
                className="rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-slate-200 transition hover:border-fuchsia-300 hover:text-white"
              >
                Edit
              </button>
              <button
                type="button"
                onClick={() => onDelete(todo.id)}
                className="rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-xs text-rose-300 transition hover:border-rose-300 hover:text-white"
              >
                <Trash2 className="mr-1 inline h-4 w-4" /> Remove
              </button>
            </div>
          </div>
        </div>
      </div>

      <button
        type="button"
        {...attributes}
        {...listeners}
        className="mt-5 flex items-center justify-center rounded-2xl border border-white/10 bg-white/5 px-3 py-2 text-xs uppercase tracking-[0.2em] text-slate-300 transition hover:border-slate-200 hover:text-white"
      >
        Drag to reorder
      </button>
    </motion.div>
  );
}
