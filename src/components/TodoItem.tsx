// import React, { useState, useEffect } from 'react'
// import EditControls from './EditControls'
// import type { TodoItem as TodoModel } from '../hooks/useTodoState'

// type Props = {
//   todo: TodoModel
//   onToggle: (id: string) => void
//   onDelete: (id: string) => void
//   onEdit: (id: string) => void
//   isEditing?: boolean
//   onSave: (id: string, title: string, genre?: string) => void
//   onCancel: (id: string) => void
// }

// const TodoItem: React.FC<Props> = ({ todo, onToggle, onDelete, onEdit, isEditing, onSave, onCancel }) => {
//   const [editTitle, setEditTitle] = useState<string>(todo.title)
//   const [editGenre, setEditGenre] = useState<string>(todo.genre || '')

//   useEffect(() => {
//     if (isEditing) {
//       setEditTitle(todo.title)
//       setEditGenre(todo.genre || '')
//     }
//   }, [isEditing, todo.title, todo.genre])

//   return (
//     <li className={`todo-item ${isEditing ? 'is-editing' : ''}`} data-js-todo-item>
//       <input
//         className="todo-item__checkbox"
//         type="checkbox"
//         checked={!!todo.isChecked}
//         onChange={() => onToggle(todo.id)}
//         data-js-todo-item-checkbox
//       />
//       {isEditing ? (
//         <div className="todo-item__edit-container">
//           <input
//             className="todo-item__edit-input"
//             value={editTitle}
//             onChange={(e) => setEditTitle(e.target.value)}
//             aria-label="Edit todo title"
//             data-js-todo-item-edit-input
//           />
//           <input
//             className="todo-item__edit-input"
//             value={editGenre}
//             onChange={(e) => setEditGenre(e.target.value)}
//             aria-label="Edit genre"
//           />
//           <EditControls
//             onSave={() => onSave(todo.id, editTitle, editGenre)}
//             onCancel={() => onCancel(todo.id)}
//           />
//         </div>
//       ) : (
//         <>
//           <div style={{ display: 'flex', flexDirection: 'column', gap: 4, flex: 1 }}>
//             <label className="todo-item__label" data-js-todo-item-label>
//               {todo.title}
//             </label>
//             {todo.genre ? (
//               <small style={{ color: 'var(--color-placeholder)', fontSize: 12 }}>{todo.genre}</small>
//             ) : null}
//           </div>
//           <div className="todo-item__actions">
//             <button className="todo-item__edit-button" onClick={() => onEdit(todo.id)} data-js-todo-item-edit-button>
//               {/* svg */}
//               <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
//                 <path
//                   d="M11.3333 1.99996C11.5084 1.82485 11.7163 1.686 11.945 1.59124C12.1737 1.49649 12.4189 1.44763 12.6667 1.44763C12.9144 1.44763 13.1596 1.49649 13.3883 1.59124C13.617 1.686 13.8249 1.82485 14 1.99996C14.1751 2.17507 14.314 2.38299 14.4087 2.6117C14.5035 2.84041 14.5523 3.08558 14.5523 3.33329C14.5523 3.58101 14.5035 3.82618 14.4087 4.05489C14.314 4.2836 14.1751 4.49152 14 4.66663L4.99998 13.6666L1.33331 14.6666L2.33331 11L11.3333 1.99996Z"
//                   stroke="#757575"
//                   strokeWidth="1.5"
//                   strokeLinecap="round"
//                   strokeLinejoin="round"
//                 />
//               </svg>
//             </button>
//             <button className="todo-item__delete-button" onClick={() => onDelete(todo.id)} data-js-todo-item-delete-button>
//               <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
//                 <path d="M15 5L5 15M5 5L15 15" stroke="#757575" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
//               </svg>
//             </button>
//           </div>
//         </>
//       )}
//     </li>
//   )
// }

// export default TodoItem


import React, { useState, useEffect } from 'react'
import EditControls from './EditControls'
import type { TodoItem as TodoModel } from '../hooks/useTodoState'

const GENRES = ['Action', 'Comedy', 'Drama', 'Sci-Fi', 'Documentary', 'Other']

type Props = {
  todo: TodoModel
  onToggle: (id: string) => void
  onDelete: (id: string) => void
  onEdit: (id: string) => void
  isEditing?: boolean
  onSave: (id: string, title: string, genre?: string) => void
  onCancel: (id: string) => void
}

const TodoItem: React.FC<Props> = ({ todo, onToggle, onDelete, onEdit, isEditing, onSave, onCancel }) => {
  const [editTitle, setEditTitle] = useState<string>(todo.title)
  const [editGenre, setEditGenre] = useState<string>(todo.genre || '')

  useEffect(() => {
    if (isEditing) {
      setEditTitle(todo.title)
      setEditGenre(todo.genre || '')
    }
  }, [isEditing, todo.title, todo.genre])

  return (
    <li className={`todo-item ${isEditing ? 'is-editing' : ''}`} data-js-todo-item>
      <input
        className="todo-item__checkbox"
        type="checkbox"
        checked={!!todo.isChecked}
        onChange={() => onToggle(todo.id)}
        data-js-todo-item-checkbox
      />
      {isEditing ? (
        <div className="todo-item__edit-container">
          <input
            className="todo-item__edit-input"
            value={editTitle}
            onChange={(e) => setEditTitle(e.target.value)}
            placeholder="Movie title"
            aria-label="Edit movie title"
            data-js-todo-item-edit-input
          />
          <select
            className="todo-item__edit-select"
            value={editGenre}
            onChange={(e) => setEditGenre(e.target.value)}
            aria-label="Edit genre"
          >
            <option value="">No genre</option>
            {GENRES.map((g) => (
              <option key={g} value={g}>
                {g}
              </option>
            ))}
          </select>
          <EditControls
            onSave={() => onSave(todo.id, editTitle, editGenre)}
            onCancel={() => onCancel(todo.id)}
          />
        </div>
      ) : (
        <>
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4, flex: 1 }}>
            <label className="todo-item__label" data-js-todo-item-label>
              {todo.title}
            </label>
            {todo.genre && (
              <small style={{ color: 'var(--color-placeholder)', fontSize: 12 }}>
                {todo.genre}
              </small>
            )}
          </div>
          <div className="todo-item__actions">
            <button className="todo-item__edit-button" onClick={() => onEdit(todo.id)} data-js-todo-item-edit-button>
              <svg width="16" height="16" viewBox="0 0 16 16" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path
                  d="M11.3333 1.99996C11.5084 1.82485 11.7163 1.686 11.945 1.59124C12.1737 1.49649 12.4189 1.44763 12.6667 1.44763C12.9144 1.44763 13.1596 1.49649 13.3883 1.59124C13.617 1.686 13.8249 1.82485 14 1.99996C14.1751 2.17507 14.314 2.38299 14.4087 2.6117C14.5035 2.84041 14.5523 3.08558 14.5523 3.33329C14.5523 3.58101 14.5035 3.82618 14.4087 4.05489C14.314 4.2836 14.1751 4.49152 14 4.66663L4.99998 13.6666L1.33331 14.6666L2.33331 11L11.3333 1.99996Z"
                  stroke="#757575"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
            <button className="todo-item__delete-button" onClick={() => onDelete(todo.id)} data-js-todo-item-delete-button>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M15 5L5 15M5 5L15 15" stroke="#757575" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>
        </>
      )}
    </li>
  )
}

export default TodoItem