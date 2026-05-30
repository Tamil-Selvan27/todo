import { AnimatePresence, motion } from 'framer-motion';
import { DndContext, DragEndEvent, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { SortableContext, arrayMove, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useMemo, useState } from 'react';
import toast, { Toaster } from 'react-hot-toast';
import confetti from 'canvas-confetti';
import {
  CalendarDays,
  CheckCircle2,
  ChevronRight,
  Moon,
  Plus,
  Search,
  Sparkles,
  SunMedium,
  TrendingUp,
} from 'lucide-react';
import { useTheme, ThemeProvider } from './context/ThemeContext';
import { useLocalStorage } from './hooks/useLocalStorage';
import { Todo, TodoFilter, TodoPriority } from './types/todo';
import Sidebar from './components/Sidebar';
import TodoCard from './components/TodoCard';
import EmptyState from './components/EmptyState';

const priorityOptions: TodoPriority[] = ['High', 'Medium', 'Low'];
const filterLabels: Record<TodoFilter, string> = {
  all: 'All',
  active: 'Active',
  completed: 'Completed',
};

const initialFormState = {
  title: '',
  dueDate: new Date().toISOString().slice(0, 10),
  priority: 'Medium' as TodoPriority,
};

function AppContent() {
  const { theme, toggleTheme } = useTheme();
  const [todos, setTodos] = useLocalStorage<Todo[]>('nova-todo-list', []);
  const [filter, setFilter] = useState<TodoFilter>('all');
  const [search, setSearch] = useState('');
  const [form, setForm] = useState(initialFormState);
  const [editing, setEditing] = useState<Todo | null>(null);

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 8 } }));

  const stats = useMemo(
    () => ({
      total: todos.length,
      completed: todos.filter((todo) => todo.completed).length,
      pending: todos.filter((todo) => !todo.completed).length,
    }),
    [todos]
  );

  const filteredTodos = useMemo(() => {
    return todos
      .filter((todo) => {
        if (filter === 'active') return !todo.completed;
        if (filter === 'completed') return todo.completed;
        return true;
      })
      .filter((todo) => todo.title.toLowerCase().includes(search.toLowerCase()));
  }, [todos, filter, search]);

  const resetForm = () => setForm(initialFormState);

  const handleSave = () => {
    if (!form.title.trim()) {
      toast.error('A task title is required.');
      return;
    }

    if (editing) {
      setTodos((current) =>
        current.map((todo) =>
          todo.id === editing.id ? { ...todo, title: form.title.trim(), dueDate: form.dueDate, priority: form.priority } : todo
        )
      );
      toast.success('Task updated successfully');
      setEditing(null);
    } else {
      const newTodo: Todo = {
        id: crypto.randomUUID(),
        title: form.title.trim(),
        dueDate: form.dueDate,
        priority: form.priority,
        completed: false,
        createdAt: new Date().toISOString(),
      };
      setTodos((current) => [newTodo, ...current]);
      toast.success('New task added');
    }

    resetForm();
  };

  const handleEdit = (todo: Todo) => {
    setEditing(todo);
    setForm({ title: todo.title, dueDate: todo.dueDate, priority: todo.priority });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleToggle = (id: string) => {
    setTodos((current) =>
      current.map((todo) => {
        if (todo.id !== id) return todo;
        const next = { ...todo, completed: !todo.completed };
        if (next.completed) {
          confetti({ particleCount: 40, spread: 90, origin: { y: 0.7 } });
          toast.success('Task completed 🎉');
        }
        return next;
      })
    );
  };

  const handleDelete = (id: string) => {
    setTodos((current) => current.filter((todo) => todo.id !== id));
    toast.success('Task removed');
  };

  const handleClearCompleted = () => {
    setTodos((current) => current.filter((todo) => !todo.completed));
    toast('Completed tasks cleared', { icon: '🧹' });
  };

  const handleDragEnd = (event: DragEndEvent) => {
    const { active, over } = event;
    if (!over || active.id === over.id) return;
    setTodos((current) => {
      const oldIndex = current.findIndex((item) => item.id === active.id);
      const newIndex = current.findIndex((item) => item.id === over.id);
      return arrayMove(current, oldIndex, newIndex);
    });
  };

  const upcomingTodo = todos
    .filter((todo) => !todo.completed)
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))[0];

  return (
    <div className="min-h-screen px-4 py-8 sm:px-6 lg:px-10">
      <Toaster position="top-right" toastOptions={{ style: { background: '#0b1223', color: '#e2e8f0' } }} />
      <div className="relative overflow-hidden rounded-[3rem] border border-white/10 bg-slate-950/60 p-6 shadow-glow backdrop-blur-2xl before:absolute before:-left-24 before:-top-24 before:h-72 before:w-72 before:rounded-full before:bg-gradient-to-br before:from-rose-500 before:to-fuchsia-500 before:opacity-20 after:absolute after:-right-24 after:-bottom-24 after:h-72 after:w-72 after:rounded-full after:bg-gradient-to-br after:from-fuchsia-300 after:to-rose-500 after:opacity-15">
        <div className="relative z-10 grid gap-8 xl:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-6">
            <div className="flex flex-col justify-between gap-6 rounded-[2.5rem] border border-white/10 bg-slate-950/90 p-6 shadow-soft sm:flex-row sm:items-center">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-fuchsia-300/80">Nova Todo Studio</p>
                <h1 className="mt-3 text-4xl font-semibold text-white sm:text-5xl">Build meaningful momentum.</h1>
                <p className="max-w-2xl text-sm leading-7 text-slate-400 sm:text-base">A premium task manager with smart filters, deadline support, and animated interactions that keep your workflow feeling luxurious.</p>
              </div>
              <button
                type="button"
                onClick={toggleTheme}
                className="inline-flex items-center gap-3 rounded-3xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-white transition hover:border-fuchsia-300 hover:text-fuchsia-100"
              >
                {theme === 'dark' ? <SunMedium className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
                {theme === 'dark' ? 'Light mode' : 'Dark mode'}
              </button>
            </div>

            <div className="grid gap-6 xl:grid-cols-[0.9fr_1.1fr]">
              <div className="glass-card rounded-[2.5rem] p-6 shadow-soft">
                <div className="mb-6 flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Task builder</p>
                    <h2 className="mt-2 text-2xl font-semibold text-white">Create or update a todo</h2>
                  </div>
                  <div className="rounded-3xl bg-gradient-to-r from-fuchsia-400 to-rose-500 px-4 py-2 text-xs uppercase tracking-[0.3em] text-slate-950 shadow-glow">Pro</div>
                </div>
                <div className="grid gap-4 sm:grid-cols-2">
                  <label className="space-y-2 text-sm text-slate-300">
                    <span>Task</span>
                    <input
                      value={form.title}
                      onChange={(e) => setForm((prev) => ({ ...prev, title: e.target.value }))}
                      className="w-full rounded-3xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-fuchsia-300"
                      placeholder="Launch redesign review"
                    />
                  </label>
                  <label className="space-y-2 text-sm text-slate-300">
                    <span>Due date</span>
                    <input
                      type="date"
                      value={form.dueDate}
                      onChange={(e) => setForm((prev) => ({ ...prev, dueDate: e.target.value }))}
                      className="w-full rounded-3xl border border-white/10 bg-slate-950/70 px-4 py-3 text-white outline-none transition focus:border-fuchsia-300"
                    />
                  </label>
                  <label className="space-y-2 text-sm text-slate-300 sm:col-span-2">
                    <span>Priority</span>
                    <div className="grid grid-cols-3 gap-3">
                      {priorityOptions.map((priority) => (
                        <button
                          key={priority}
                          type="button"
                          onClick={() => setForm((prev) => ({ ...prev, priority }))}
                          className={`rounded-3xl border px-4 py-3 text-sm font-semibold transition ${form.priority === priority ? 'border-fuchsia-300 bg-fuchsia-500/10 text-white' : 'border-white/10 bg-slate-950/60 text-slate-300 hover:border-fuchsia-300 hover:text-white'}`}
                        >
                          {priority}
                        </button>
                      ))}
                    </div>
                  </label>
                </div>
                <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                  <div className="text-sm text-slate-400">{editing ? 'Editing existing task' : 'Ready for a new task'}</div>
                  <button
                    type="button"
                    onClick={handleSave}
                    className="inline-flex items-center gap-2 rounded-3xl bg-gradient-to-r from-fuchsia-400 to-rose-500 px-6 py-3 text-sm font-semibold text-slate-950 shadow-glow transition hover:brightness-110"
                  >
                    <Plus className="h-4 w-4" />
                    {editing ? 'Update task' : 'Add task'}
                  </button>
                </div>
              </div>

              <div className="glass-card rounded-[2.5rem] p-6 shadow-soft">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Focus insight</p>
                    <h2 className="mt-2 text-2xl font-semibold text-white">Next milestone</h2>
                  </div>
                  <TrendingUp className="h-6 w-6 text-fuchsia-300" />
                </div>
                <div className="mt-8 grid gap-3 rounded-[2rem] border border-white/10 bg-slate-950/80 p-5">
                  <div className="flex items-center justify-between gap-3 text-sm text-slate-400">
                    <span>Upcoming deadline</span>
                    <span className="text-white">{upcomingTodo ? upcomingTodo.dueDate : 'No pending tasks'}</span>
                  </div>
                  <div className="rounded-3xl bg-white/5 p-4 text-sm leading-6 text-slate-300">
                    {upcomingTodo ? upcomingTodo.title : 'Stay consistent and add your first task to begin tracking progress.'}
                  </div>
                  <div className="rounded-3xl bg-gradient-to-r from-rose-500 to-fuchsia-500 p-4 text-center text-sm font-semibold text-slate-950 shadow-glow">
                    {upcomingTodo ? `Priority ${upcomingTodo.priority}` : 'Daily routine ready'}
                  </div>
                </div>
              </div>
            </div>
          </div>

          <Sidebar total={stats.total} completed={stats.completed} pending={stats.pending} onReset={handleClearCompleted} />
        </div>
      </div>

      <div className="mt-8 grid gap-8 xl:grid-cols-[0.72fr_0.28fr]">
        <div className="space-y-6">
          <div className="glass-card rounded-[2.5rem] border-white/10 p-6 shadow-soft">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-fuchsia-300/80">Workspace</p>
                <h2 className="mt-3 text-3xl font-semibold text-white">Tasks board</h2>
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <div className="relative flex w-full items-center rounded-3xl border border-white/10 bg-slate-950/70 px-4 py-3 text-slate-300 sm:w-auto">
                  <Search className="mr-3 h-5 w-5 text-fuchsia-300" />
                  <input
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search tasks"
                    className="w-full bg-transparent text-sm text-white outline-none placeholder:text-slate-500"
                  />
                </div>
                <div className="flex flex-wrap gap-2">
                  {(['all', 'active', 'completed'] as TodoFilter[]).map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setFilter(option)}
                      className={`rounded-3xl px-4 py-2 text-sm font-semibold transition ${filter === option ? 'bg-gradient-to-r from-fuchsia-400 to-rose-500 text-slate-950 shadow-glow' : 'border border-white/10 bg-white/5 text-slate-300 hover:border-fuchsia-300 hover:text-white'}`}
                    >
                      {filterLabels[option]}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {todos.length > 0 ? (
            <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
              <SortableContext items={filteredTodos.map((todo) => todo.id)} strategy={verticalListSortingStrategy}>
                <div className="space-y-4">
                  <AnimatePresence>
                    {filteredTodos.map((todo) => (
                      <TodoCard key={todo.id} todo={todo} onToggle={handleToggle} onDelete={handleDelete} onEdit={handleEdit} />
                    ))}
                  </AnimatePresence>
                </div>
              </SortableContext>
            </DndContext>
          ) : (
            <EmptyState />
          )}
        </div>

        <motion.section
          initial={{ opacity: 0, y: 32 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-6"
        >
          <div className="glass-card rounded-[2.5rem] border-white/10 p-6 shadow-soft">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Focus meter</p>
                <h3 className="mt-2 text-2xl font-semibold text-white">Progress stats</h3>
              </div>
              <CalendarDays className="h-6 w-6 text-fuchsia-300" />
            </div>
            <div className="mt-6 space-y-4">
              <div className="rounded-3xl bg-white/5 p-4">
                <div className="mb-3 flex items-center justify-between text-sm text-slate-400">
                  <span>Completed</span>
                  <span>{stats.completed}/{stats.total}</span>
                </div>
                <div className="h-3 overflow-hidden rounded-full bg-slate-800">
                  <div className="h-full rounded-full bg-gradient-to-r from-fuchsia-400 to-rose-500" style={{ width: `${stats.total ? (stats.completed / stats.total) * 100 : 0}%` }} />
                </div>
              </div>
              <div className="grid gap-3 sm:grid-cols-2">
                <div className="rounded-3xl bg-slate-950/70 p-4 text-sm text-slate-300">
                  <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Pending tasks</p>
                  <p className="mt-3 text-3xl font-semibold text-white">{stats.pending}</p>
                </div>
                <div className="rounded-3xl bg-slate-950/70 p-4 text-sm text-slate-300">
                  <p className="text-xs uppercase tracking-[0.28em] text-slate-500">Activity</p>
                  <p className="mt-3 text-3xl font-semibold text-white">{stats.total ? `${Math.round((stats.completed / stats.total) * 100)}%` : '0%'}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="glass-card rounded-[2.5rem] border-white/10 p-6 shadow-soft">
            <div className="flex items-center justify-between gap-4">
              <div>
                <p className="text-sm uppercase tracking-[0.3em] text-slate-400">Motivation</p>
                <h3 className="mt-2 text-2xl font-semibold text-white">Smart insights</h3>
              </div>
              <Sparkles className="h-6 w-6 text-fuchsia-300" />
            </div>
            <div className="mt-6 space-y-4 text-slate-300">
              <p>“Small wins compound faster than big leaps. Focus on finishing one task at a time.”</p>
              <div className="rounded-3xl border border-white/10 bg-white/5 p-4 text-sm">
                <p className="font-semibold text-white">Suggestion</p>
                <p className="mt-2">Break today's most urgent item into micro-steps and lock in a starting hour.</p>
              </div>
            </div>
          </div>
        </motion.section>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}
