import React from 'react'
import TodoItem from './TodoItem'
import { Link } from 'react-router-dom'
import type { GroupedTodos } from '../hooks/useTodoState'
import { UNCATEGORIZED_GENRE } from '../hooks/useTodoState'

type Props = {
  todos: GroupedTodos
  onDelete: (id: string) => void
  onToggle: (id: string) => void
  onEdit: (id: string) => void
  onSave: (id: string, title: string, genre?: string) => void
  onCancel: (id: string) => void
  editingItemId?: string | null
}

const TodoList: React.FC<Props> = ({ todos, onDelete, onToggle, onEdit, onSave, onCancel, editingItemId }) => {
  const totalMovies = Object.values(todos).flat().length

  if (totalMovies === 0) {
    return <p className="todo__empty-message">No movies yet — add one.</p>
  }

  return (
    <div className="todo__list-container">
      {Object.entries(todos).map(([genre, genreTodos]) => {
        // Не создаем ссылку для жанра "Без жанра"
        const isUncategorized = genre === UNCATEGORIZED_GENRE
        
        return (
          <div key={genre} className="todo-group">
            {isUncategorized ? (
              // Статический заголовок без ссылки
              <h3 className="todo-group__title todo-group__title--static">
                {genre} 
                {/* <span className="todo-group__count">({genreTodos.length})</span> */}
              </h3>
            ) : (
              // Кликабельный заголовок со ссылкой
              <Link 
                to={`/genre/${encodeURIComponent(genre)}`} 
                className="todo-group__title-link"
              >
                
                <h3 className="todo-group__title">
                  {genre} 
                  {/* <span className="todo-group__count">({genreTodos.length})</span> */}
                  <svg 
                    width="16" 
                    height="16" 
                    viewBox="0 0 16 16" 
                    fill="none" 
                    className="todo-group__icon"
                  >
                    <path 
                      d="M6 12L10 8L6 4" 
                      stroke="currentColor" 
                      strokeWidth="2" 
                      strokeLinecap="round" 
                      strokeLinejoin="round"
                    />
                  </svg>
                </h3>
              </Link>
            )}
            <ul className="todo__list" data-js-todo-list>
              {genreTodos.map((todo) => (
                <TodoItem
                  key={todo.id}
                  todo={todo}
                  onDelete={onDelete}
                  onToggle={onToggle}
                  onEdit={onEdit}
                  onSave={onSave}
                  onCancel={onCancel}
                  isEditing={editingItemId === todo.id}
                />
              ))}
            </ul>
          </div>
        )
      })}
    </div>
  )
}

export default TodoList