import React, { useState } from 'react'

const GENRES = ['Action', 'Comedy', 'Drama', 'Sci-Fi', 'Documentary', 'Other']

const NewTaskForm = ({ addTask }) => {
  const [taskTitle, setTaskTitle] = useState('')
  const [genre, setGenre] = useState('')

  const handleSubmit = (event) => {
    event.preventDefault()
    const title = taskTitle.trim()
    if (!title) return
    addTask(title, genre)
    setTaskTitle('')
    setGenre('')
  }

  return (
    <form onSubmit={handleSubmit} className="todo__form" data-js-todo-new-task-form>
      <input
        type="text"
        value={taskTitle}
        onChange={(e) => setTaskTitle(e.target.value)}
        placeholder="New movie"
        className="field__input"
        required
        data-js-todo-new-task-input
      />
      <select
        value={genre}
        onChange={(e) => setGenre(e.target.value)}
        className="field__input "
        aria-label="Genre"
      >
        <option className='genre' value="">Genre (optional)</option>
        {GENRES.map((g) => (
          <option className='genre' key={g} value={g}>
            {g}
          </option>
        ))}
      </select>
      <button type="submit" className="button">
        Add
      </button>
    </form>
  )
}

export default NewTaskForm

