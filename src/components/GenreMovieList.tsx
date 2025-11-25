import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { useTodoState } from '../hooks/useTodoState';
import TodoItem from './TodoItem';
import ThemeToggle from './ThemeToggle';

const GenreMovieList: React.FC = () => {
  const { genreName } = useParams<{ genreName: string }>();
  const { 
    flatTodos, 
    deleteTodo, 
    toggleCheckedState, 
    startEditing, 
    cancelEditing, 
    updateTodoTitle, 
    editingItemId 
  } = useTodoState();

  // Декодируем название жанра из URL
  const decodedGenreName = decodeURIComponent(genreName || '');
  
  // Фильтруем фильмы по жанру
  const genreMovies = flatTodos.filter(todo => 
    todo.genre?.toLowerCase() === decodedGenreName.toLowerCase()
  );

  return (
    <div className="todo">
      <div className="todo__header">
        <Link to="/" className="todo__back-button">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
            <path d="M15 10H5M5 10L10 5M5 10L10 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
          Back to all movies
        </Link>
        <ThemeToggle />
      </div>
      
      <h1 className="todo__title">
        {decodedGenreName} Movies 
        <span className="todo__count">({genreMovies.length})</span>
      </h1>

      {genreMovies.length === 0 ? (
        <div className="todo__empty-state">
          <p className="todo__empty-message">No movies found in {decodedGenreName} genre.</p>
          <Link to="/" className="button">Add some movies</Link>
        </div>
      ) : (
        <ul className="todo__list">
          {genreMovies.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onDelete={deleteTodo}
              onToggle={toggleCheckedState}
              onEdit={startEditing}
              onSave={updateTodoTitle}
              onCancel={cancelEditing}
              isEditing={editingItemId === todo.id}
            />
          ))}
        </ul>
      )}
    </div>
  );
};

export default GenreMovieList;