// import { useState, useCallback } from 'react'
// import { useLocalStorage } from './useLocalStorage'

// export const useTodoState = () => {
//   const [todos, setTodos] = useLocalStorage('todoItems', [])
//   const [searchQuery, setSearchQuery] = useState('')
//   const [editingItemId, setEditingItemId] = useState(null)

//   const addTodo = useCallback(
//     (title, genre = '') => {
//       const id =
//         typeof crypto !== 'undefined' && crypto.randomUUID
//           ? crypto.randomUUID()
//           : String(Date.now())
//       const newTodo = { id, title, genre, isChecked: false }
//       setTodos((prev) => [...prev, newTodo])
//     },
//     [setTodos]
//   )

//   const deleteTodo = useCallback(
//     (id) => {
//       setTodos((prev) => prev.filter((t) => t.id !== id))
//       if (editingItemId === id) setEditingItemId(null)
//     },
//     [setTodos, editingItemId]
//   )

//   const toggleCheckedState = useCallback((id) => {
//     setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, isChecked: !t.isChecked } : t)))
//   }, [setTodos])

//   const startEditing = useCallback((id) => {
//     setEditingItemId(id)
//   }, [])

//   const cancelEditing = useCallback(() => {
//     setEditingItemId(null)
//   }, [])

//   const updateTodo = useCallback(
//     (id, title, genre = '') => {
//       setTodos((prev) => prev.map((t) => (t.id === id ? { ...t, title, genre } : t)))
//       setEditingItemId(null)
//     },
//     [setTodos]
//   )

//   const clearAllTodos = useCallback(() => setTodos([]), [setTodos])

//   const filteredTodos = todos.filter((todo) => {
//     if (!searchQuery) return true
//     const q = searchQuery.toLowerCase()
//     return (
//       (todo.title && todo.title.toLowerCase().includes(q)) ||
//       (todo.genre && todo.genre.toLowerCase().includes(q))
//     )
//   })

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
//     clearAllTodos,
//     setTodos,
//   }
// }

import { useState, useCallback } from 'react';
import { useLocalStorage } from './useLocalStorage';

export type TodoItem = {
  id: string;
  title: string;
  genre?: string;
  isChecked?: boolean;
};

export const useTodoState = () => {
  const [todos, setTodos] = useLocalStorage<TodoItem[]>('todoItems', []);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [editingItemId, setEditingItemId] = useState<string | null>(null);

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

  const filteredTodos = todos.filter(todo => {
    if (!searchQuery) return true;
    const q = searchQuery.toLowerCase();
    return (todo.title?.toLowerCase().includes(q) || todo.genre?.toLowerCase().includes(q));
  });

  return {
    todos: filteredTodos,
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