// import React from 'react';
// import TodoItem from './TodoItem';

// const TodoList = ({ todos, onDelete, onToggle, onEdit, onSave, onCancel, editingItemId }) => {
//     return (
//         <ul className="todo__list" data-js-todo-list>
//             {todos.map(todo => (
//                 <TodoItem 
//                     key={todo.id} 
//                     todo={todo} 
//                     onDelete={onDelete} 
//                     onToggle={onToggle} 
//                     onEdit={onEdit}
//                     onSave={onSave}
//                     onCancel={onCancel}
//                     isEditing={editingItemId === todo.id}
//                 />
//             ))}
//         </ul>
//     );
// };

// export default TodoList;

import React from 'react'
import TodoItem from './TodoItem'
import type { TodoItem as TodoModel } from '../hooks/useTodoState'

type Props = {
  todos: TodoModel[]
  onDelete: (id: string) => void
  onToggle: (id: string) => void
  onEdit: (id: string) => void
  onSave: (id: string, title: string, genre?: string) => void
  onCancel: (id: string) => void
  editingItemId?: string | null
}

const TodoList: React.FC<Props> = ({ todos = [], onDelete, onToggle, onEdit, onSave, onCancel, editingItemId }) => {
  if (!todos.length) {
    return <p className="todo__empty-message">No movies yet — add one.</p>
  }

  return (
    <ul className="todo__list" data-js-todo-list>
      {todos.map((todo) => (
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
  )
}

export default TodoList