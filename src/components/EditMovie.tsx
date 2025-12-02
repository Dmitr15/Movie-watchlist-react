import React, { useState, useEffect } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { useTodoState } from '../hooks/useTodoState';
import ThemeToggle from './ThemeToggle';

const GENRES = ['Action', 'Comedy', 'Drama', 'Sci-Fi', 'Documentary', 'Other'];

const EditMovie: React.FC = () => {
    const { movieId } = useParams<{ movieId: string }>();
    const navigate = useNavigate();
    const { flatTodos, updateTodoTitle } = useTodoState();
    
    const [title, setTitle] = useState<string>('');
    const [genre, setGenre] = useState<string>('');
    const [loading, setLoading] = useState<boolean>(true);
    const [error, setError] = useState<string>('');

    const movieToEdit = flatTodos.find(todo => todo.id === movieId);

    useEffect(() => {
        if (movieToEdit) {
            setTitle(movieToEdit.title);
            setGenre(movieToEdit.genre || '');
            setLoading(false);
        } else {
            setError('Movie not found');
            setLoading(false);
        }
    }, [movieToEdit]);

    const handleSave = () => {
        if (!title.trim()) {
            setError('Title is required');
            return;
        }

        if (movieId) {
            updateTodoTitle(movieId, title, genre);
            navigate('/');
        }
    };

    const handleCancel = () => {
        navigate('/');
    };

    if (loading) {
        return <div className="todo">Loading...</div>;
    }

    if (!movieToEdit && !loading) {
        return (
            <div className="todo">
                <ThemeToggle />
                <h1 className="todo__title">Movie not found</h1>
                <Link to="/" className="button">Back to movies</Link>
            </div>
        );
    }

    return (
        <div className="todo">
            <div className="todo__header">
                <Link to="/" className="todo__back-button">
                    <svg width="20" height="20" viewBox="0 0 20 20" fill="none" xmlns="http://www.w3.org/2000/svg">
                        <path d="M15 10H5M5 10L10 5M5 10L10 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    Back to movies
                </Link>
                <ThemeToggle />
            </div>

            <h1 className="todo__title">Edit Movie</h1>

            {error && (
                <div style={{ color: 'red', marginBottom: '16px' }}>
                    {error}
                </div>
            )}

            <div className="todo__form" 
            style={{ flexDirection: 'column', gap: '16px' }}
            >
                <div className="field">
                    <input
                        className="field__input title-edit"
                        type="text"
                        value={title}
                        onChange={(e) => setTitle(e.target.value)}
                        placeholder="Movie title"
                        aria-label="Movie title"
                    />
                </div>

                <div className="field">
                    <select
                        className="field__input"
                        value={genre}
                        onChange={(e) => setGenre(e.target.value)}
                        aria-label="Genre"
                    >
                        <option className='genre-label' value="">Select genre (optional)</option>
                        {GENRES.map((g) => (
                            <option className='genre-label' key={g} value={g}>
                                {g}
                            </option>
                        ))}
                    </select>
                </div>

                <div style={{ display: 'flex', gap: '12px', justifyContent: 'flex-end' }}>
                    <button
                        className="button button--secondary"
                        type="button"
                        onClick={handleCancel}
                    >
                        Cancel
                    </button>
                    <button
                        className="button"
                        type="button"
                        onClick={handleSave}
                    >
                        Save Changes
                    </button>
                </div>
            </div>
        </div>
    );
};

export default EditMovie;