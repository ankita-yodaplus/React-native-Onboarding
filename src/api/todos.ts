import { http } from './client';
import { Todo } from '../types';

export async function fetchTodos(): Promise<Todo[]> {
  const { data } = await http.get<Todo[]>('/todos?_sort=createdAt&_order=desc');
  return data;
}

export async function createTodo(title: string): Promise<Todo> {
  const payload = { title, completed: false, createdAt: new Date().toISOString() };
  const { data } = await http.post<Todo>('/todos', payload);
  return data;
}

export async function updateTodo(id: string, patch: Partial<Todo>): Promise<Todo> {
  const { data } = await http.patch<Todo>(`/todos/${id}`, patch);
  return data;
}

export async function deleteTodo(id: string): Promise<void> {
  await http.delete(`/todos/${id}`);
}
