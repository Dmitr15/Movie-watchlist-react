// import React from 'react'
// import TodoItem from './TodoItem'
// import type { TodoItem as TodoModel } from '../hooks/useTodoState'

// type Props = {
//   todos: TodoModel[]
//   onDelete: (id: string) => void
//   onToggle: (id: string) => void
//   onEdit: (id: string) => void
//   onSave: (id: string, title: string, genre?: string) => void
//   onCancel: (id: string) => void
//   editingItemId?: string | null
// }

// const TodoList: React.FC<Props> = ({ todos = [], onDelete, onToggle, onEdit, onSave, onCancel, editingItemId }) => {
//   if (!todos.length) {
//     return <p className="todo__empty-message">No movies yet — add one.</p>
//   }

//   return (
//     <ul className="todo__list" data-js-todo-list>
//       {todos.map((todo) => (
//         <TodoItem
//           key={todo.id}
//           todo={todo}
//           onDelete={onDelete}
//           onToggle={onToggle}
//           onEdit={onEdit}
//           onSave={onSave}
//           onCancel={onCancel}
//           isEditing={editingItemId === todo.id}
//         />
//       ))}
//     </ul>
//   )
// }

// export default TodoList

import React from 'react'
import TodoItem from './TodoItem'
import type { GroupedTodos } from '../hooks/useTodoState'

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
      {Object.entries(todos).map(([genre, genreTodos]) => (
        <div key={genre} className="todo-group">
          <h3 className="todo-group__title">
            {genre} <span className="todo-group__count">({genreTodos.length})</span>
          </h3>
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
      ))}
    </div>
  )
}

export default TodoList