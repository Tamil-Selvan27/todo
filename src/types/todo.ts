export type TodoPriority = 'High' | 'Medium' | 'Low';
export type TodoFilter = 'all' | 'active' | 'completed';

export interface Todo {
  id: string;
  title: string;
  dueDate: string;
  priority: TodoPriority;
  completed: boolean;
  createdAt: string;
}
