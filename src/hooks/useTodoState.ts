import { useState, useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';

export type TodoItem = {
  id: string;
  title: string;
  genre?: string;
  isChecked?: boolean;
};

export type GroupedTodos = {
  [genre: string]: TodoItem[];
};

export const UNCATEGORIZED_GENRE = 'Без жанра';

export const useTodoState = () => {
  const [todos, setTodos] = useLocalStorage<TodoItem[]>('todoItems', []);
  const [searchQuery, setSearchQuery] = useState<string>('');

  const groupedTodos = todos.reduce<GroupedTodos>((acc, todo) => {
    const genre = todo.genre || UNCATEGORIZED_GENRE;
    if (!acc[genre]) {
      acc[genre] = [];
    }
    acc[genre].push(todo);
    return acc;
  }, {});

  const flatTodos = todos;

  const addTodo = useCallback((title: string, genre = '') => {
    const id = typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : String(Date.now());
    const newTodo: TodoItem = { id, title, genre, isChecked: false };
    setTodos(prev => [...prev, newTodo]);
  }, [setTodos]);

  const deleteTodo = useCallback((id: string) => {
    setTodos(prev => prev.filter(t => t.id !== id));
  }, [setTodos]);

  const toggleCheckedState = useCallback((id: string) => {
    setTodos(prev => prev.map(t => (t.id === id ? { ...t, isChecked: !t.isChecked } : t)));
  }, [setTodos]);

  const updateTodoTitle = useCallback((id: string, title: string, genre = '') => {
    setTodos(prev => prev.map(t => (t.id === id ? { ...t, title, genre } : t)));
  }, [setTodos]);

  const filteredGroupedTodos = Object.entries(groupedTodos).reduce<GroupedTodos>((acc, [genre, genreTodos]) => {
    if (!searchQuery) {
      acc[genre] = genreTodos;
      return acc;
    }

    const q = searchQuery.toLowerCase();
    const filtered = genreTodos.filter(todo => 
      todo.title?.toLowerCase().includes(q) || todo.genre?.toLowerCase().includes(q)
    );

    if (filtered.length > 0) {
      acc[genre] = filtered;
    }

    return acc;
  }, {});

  return {
    todos: filteredGroupedTodos,
    flatTodos,
    addTodo,
    deleteTodo,
    toggleCheckedState,
    updateTodoTitle,
    setSearchQuery,
    searchQuery,
    clearAllTodos: () => setTodos([]),
    setTodos,
  };
};