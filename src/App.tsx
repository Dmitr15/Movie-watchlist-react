import React from 'react';
import Todo from './components/Todo';
import ThemeToggle from './components/ThemeToggle';
import './styles/styles.css';

const App = () => {
    return (
        <div className="app">
            <ThemeToggle />
            <Todo />
        </div>
    );
};

export default App;
