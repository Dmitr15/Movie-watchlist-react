export const LOCAL_STORAGE_KEYS = {
    todoItems: 'todo-items',
};

export const getItems = () => {
    const rawData = localStorage.getItem(LOCAL_STORAGE_KEYS.todoItems);
    if (!rawData) {
        return [];
    }
    try {
        const parsedData = JSON.parse(rawData);
        return Array.isArray(parsedData) ? parsedData : [];
    } catch {
        console.error('Todo item parse error');
        return [];
    }
};

export const saveItems = (items) => {
    localStorage.setItem(LOCAL_STORAGE_KEYS.todoItems, JSON.stringify(items));
};

export const clearItems = () => {
    localStorage.removeItem(LOCAL_STORAGE_KEYS.todoItems);
};