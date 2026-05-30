import type { TodoPriority } from '../types/todo';

export const priorityStyles: Record<TodoPriority, string> = {
  High: 'from-rose-400 to-red-500',
  Medium: 'from-amber-400 to-orange-500',
  Low: 'from-emerald-400 to-fuchsia-500',
};
