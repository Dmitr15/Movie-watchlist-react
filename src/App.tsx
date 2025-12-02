import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Todo from './components/Todo';
import GenreMovieList from './components/GenreMovieList';
import EditMovie from './components/EditMovie';
import './styles/styles.css';

const App = () => {
    return (
        <Router>
            <div className="app">
                <Routes>
                    <Route path="/" element={<Todo />} />
                    <Route path="/genre/:genreName" element={<GenreMovieList />} />
                    <Route path="/edit/:movieId" element={<EditMovie />} />
                </Routes>
            </div>
        </Router>
    );
};

export default App;