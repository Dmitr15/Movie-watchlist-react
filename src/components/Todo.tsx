import React from 'react'
import TodoList from './TodoList'
import NewTaskForm from './NewTaskForm'
import SearchForm from './SearchForm'
import ThemeToggle from './ThemeToggle'
import { useTodoState } from '../hooks/useTodoState'

const Todo: React.FC = () => {
  const {
    todos,
    addTodo,
    deleteTodo,
    toggleCheckedState,
    setSearchQuery,
  } = useTodoState()

  return (
    <div className="todo">
      <ThemeToggle />
      <h1 className="todo__title">Movie Watchlist</h1>
      <NewTaskForm addTask={addTodo} />
      <SearchForm onSearch={setSearchQuery} />
      <TodoList
        todos={todos}
        onDelete={deleteTodo}
        onToggle={toggleCheckedState}
      />
    </div>
  )
}

export default Todo