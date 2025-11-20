import React from 'react';
import Todo from './components/Todo';
import ThemeToggle from './components/ThemeToggle';
import './styles/styles.css';

const App = () => {
    return (
        <div className="app">
            <ThemeToggle />
            <h1 className="app-title">Movie Watchlist</h1>
            <Todo />
        </div>
    );
};

export default App;
