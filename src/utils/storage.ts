import type { Todo } from '../types/todo';

const TODOS_KEY = 'nova-todo-list';

export const loadTodos = (): Todo[] => {
  if (typeof window === 'undefined') return [];
  try {
    const stored = window.localStorage.getItem(TODOS_KEY);
    return stored ? (JSON.parse(stored) as Todo[]) : [];
  } catch {
    return [];
  }
};

export const saveTodos = (todos: Todo[]) => {
  if (typeof window === 'undefined') return;
  window.localStorage.setItem(TODOS_KEY, JSON.stringify(todos));
};
