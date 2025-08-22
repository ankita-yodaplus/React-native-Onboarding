import React, { useCallback, useEffect, useMemo, useState } from 'react';
import constate from 'constate';
import { Todo } from '../types';
import * as api from '../api/todos';

/**
 * useTodoLogic encapsulates global state + API calls.
 * Constate provides <TodoProvider> and useTodos() hook.
 */
function useTodoLogic() {
  const [todos, setTodos] = useState<Todo[]>([]);
  const [loading, setLoading] = useState(false);

  const load = useCallback(async () => {
    setLoading(true);
    try { setTodos(await api.fetchTodos()); }
    finally { setLoading(false); }
  }, []);

  const add = useCallback(async (title: string) => {
    const created = await api.createTodo(title);
    setTodos(prev => [created, ...prev]);
    return created;
  }, []);

  const edit = useCallback(async (id: string, title: string) => {
    const updated = await api.updateTodo(id, { title });
    setTodos(prev => prev.map(t => (t.id === id ? updated : t)));
    return updated;
  }, []);

  const toggle = useCallback(async (id: string) => {
    const current = todos.find(t => t.id === id);
    if (!current) return;
    const updated = await api.updateTodo(id, { completed: !current.completed });
    setTodos(prev => prev.map(t => (t.id === id ? updated : t)));
  }, [todos]);

  const remove = useCallback(async (id: string) => {
    await api.deleteTodo(id);
    setTodos(prev => prev.filter(t => t.id !== id));
  }, []);

  useEffect(() => { load(); }, [load]);

  return useMemo(() => ({ todos, loading, load, add, edit, toggle, remove }), [todos, loading, load, add, edit, toggle, remove]);
}

export const [TodoProvider, useTodos] = constate(useTodoLogic);
