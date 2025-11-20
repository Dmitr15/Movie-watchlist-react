import React from 'react';
import TodoItem from './TodoItem';

const TodoList = ({ todos, onDelete, onToggle, onEdit, onSave, onCancel, editingItemId }) => {
    return (
        <ul className="todo__list" data-js-todo-list>
            {todos.map(todo => (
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
    );
};

export default TodoList;