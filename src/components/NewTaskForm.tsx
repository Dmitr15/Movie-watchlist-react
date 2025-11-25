// import React, { useState, FormEvent } from 'react'

// const GENRES = ['Action', 'Comedy', 'Drama', 'Sci-Fi', 'Documentary', 'Other']

// type Props = {
//   addTask: (title: string, genre?: string) => void
// }

// const NewTaskForm: React.FC<Props> = ({ addTask }) => {
//   const [taskTitle, setTaskTitle] = useState<string>('')
//   const [genre, setGenre] = useState<string>('')

//   const handleSubmit = (event: FormEvent) => {
//     event.preventDefault()
//     const title = taskTitle.trim()
//     if (!title) return
//     addTask(title, genre)
//     setTaskTitle('')
//     setGenre('')
//   }

//   return (
//     <form onSubmit={handleSubmit} className="todo__form" data-js-todo-new-task-form>
//       <input
//         type="text"
//         value={taskTitle}
//         onChange={(e) => setTaskTitle(e.target.value)}
//         placeholder="New movie"
//         className="field__input"
//         required
//         data-js-todo-new-task-input
//       />
//       <select
//         value={genre}
//         onChange={(e) => setGenre(e.target.value)}
//         className="field__input"
//         aria-label="Genre"
//       >
//         <option className='genre' value="">Genre (optional)</option>
//         {GENRES.map((g) => (
//           <option className='genre' key={g} value={g}>
//             {g}
//           </option>
//         ))}
//       </select>
//       <button type="submit" className="button">
//         Add
//       </button>
//     </form>
//   )
// }

// export default NewTaskForm


import React, { useState, FormEvent } from 'react'

const GENRES = ['Action', 'Comedy', 'Drama', 'Sci-Fi', 'Documentary', 'Other']

type Props = {
  addTask: (title: string, genre?: string) => void
}

const NewTaskForm: React.FC<Props> = ({ addTask }) => {
  const [taskTitle, setTaskTitle] = useState<string>('')
  const [genre, setGenre] = useState<string>('')

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault()
    const title = taskTitle.trim()
    if (!title) return
    addTask(title, genre)
    setTaskTitle('')
    setGenre('')
  }

  return (
    <form onSubmit={handleSubmit} className="todo__form" data-js-todo-new-task-form>
      <div style={{ display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
        <input
          type="text"
          value={taskTitle}
          onChange={(e) => setTaskTitle(e.target.value)}
          placeholder="New movie title"
          className="field__input"
          style={{ flex: '2' }}
          required
          data-js-todo-new-task-input
        />
        <select
          value={genre}
          onChange={(e) => setGenre(e.target.value)}
          className="field__input"
          style={{ flex: '1', minWidth: '140px' }}
          aria-label="Genre"
        >
          <option value="">Genre (optional)</option>
          {GENRES.map((g) => (
            <option key={g} value={g}>
              {g}
            </option>
          ))}
        </select>
        <button type="submit" className="button" style={{ flex: '0 0 auto' }}>
          Add
        </button>
      </div>
    </form>
  )
}

export default NewTaskForm