// import { useState, useCallback } from 'react';
// import { useLocalStorage } from './useLocalStorage';

// export type TodoItem = {
//   id: string;
//   title: string;
//   genre?: string;
//   isChecked?: boolean;
// };

// export const useTodoState = () => {
//   const [todos, setTodos] = useLocalStorage<TodoItem[]>('todoItems', []);
//   const [searchQuery, setSearchQuery] = useState<string>('');
//   const [editingItemId, setEditingItemId] = useState<string | null>(null);

//   const addTodo = useCallback((title: string, genre = '') => {
//     const id = typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : String(Date.now());
//     const newTodo: TodoItem = { id, title, genre, isChecked: false };
//     setTodos(prev => [...prev, newTodo]);
//   }, [setTodos]);

//   const deleteTodo = useCallback((id: string) => {
//     setTodos(prev => prev.filter(t => t.id !== id));
//     if (editingItemId === id) setEditingItemId(null);
//   }, [setTodos, editingItemId]);

//   const toggleCheckedState = useCallback((id: string) => {
//     setTodos(prev => prev.map(t => (t.id === id ? { ...t, isChecked: !t.isChecked } : t)));
//   }, [setTodos]);

//   const startEditing = useCallback((id: string) => setEditingItemId(id), []);
//   const cancelEditing = useCallback(() => setEditingItemId(null), []);
//   const updateTodo = useCallback((id: string, title: string, genre = '') => {
//     setTodos(prev => prev.map(t => (t.id === id ? { ...t, title, genre } : t)));
//     setEditingItemId(null);
//   }, [setTodos]);

//   const filteredTodos = todos.filter(todo => {
//     if (!searchQuery) return true;
//     const q = searchQuery.toLowerCase();
//     return (todo.title?.toLowerCase().includes(q) || todo.genre?.toLowerCase().includes(q));
//   });

//   return {
//     todos: filteredTodos,
//     addTodo,
//     deleteTodo,
//     toggleCheckedState,
//     startEditing,
//     cancelEditing,
//     updateTodoTitle: updateTodo,
//     setSearchQuery,
//     searchQuery,
//     editingItemId,
//     clearAllTodos: () => setTodos([]),
//     setTodos,
//   };
// };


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

export const useTodoState = () => {
  const [todos, setTodos] = useLocalStorage<TodoItem[]>('todoItems', []);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [editingItemId, setEditingItemId] = useState<string | null>(null);

  // Группировка todos по жанрам
  const groupedTodos = todos.reduce<GroupedTodos>((acc, todo) => {
    const genre = todo.genre || 'Без жанра';
    if (!acc[genre]) {
      acc[genre] = [];
    }
    acc[genre].push(todo);
    return acc;
  }, {});

  const addTodo = useCallback((title: string, genre = '') => {
    const id = typeof crypto !== 'undefined' && crypto.randomUUID ? crypto.randomUUID() : String(Date.now());
    const newTodo: TodoItem = { id, title, genre, isChecked: false };
    setTodos(prev => [...prev, newTodo]);
  }, [setTodos]);

  const deleteTodo = useCallback((id: string) => {
    setTodos(prev => prev.filter(t => t.id !== id));
    if (editingItemId === id) setEditingItemId(null);
  }, [setTodos, editingItemId]);

  const toggleCheckedState = useCallback((id: string) => {
    setTodos(prev => prev.map(t => (t.id === id ? { ...t, isChecked: !t.isChecked } : t)));
  }, [setTodos]);

  const startEditing = useCallback((id: string) => setEditingItemId(id), []);
  const cancelEditing = useCallback(() => setEditingItemId(null), []);
  
  const updateTodo = useCallback((id: string, title: string, genre = '') => {
    setTodos(prev => prev.map(t => (t.id === id ? { ...t, title, genre } : t)));
    setEditingItemId(null);
  }, [setTodos]);

  // Фильтрация с учетом группировки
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
    todos: filteredGroupedTodos,  // Теперь возвращаем сгруппированные todos
    flatTodos: todos,             // Плоский список для обратной совместимости
    addTodo,
    deleteTodo,
    toggleCheckedState,
    startEditing,
    cancelEditing,
    updateTodoTitle: updateTodo,
    setSearchQuery,
    searchQuery,
    editingItemId,
    clearAllTodos: () => setTodos([]),
    setTodos,
  };
};