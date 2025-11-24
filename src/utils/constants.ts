export const SELECTORS = {
    root: '[data-js-todo]',
    newTaskForm: '[data-js-todo-new-task-form]',
    searchTaskForm: '[data-js-todo-search-task-form]',
    newTaskInput: '[data-js-todo-new-task-input]',
    totalTasks: '[data-js-todo-that-task]',
    searchTaskInput: '[data-js-todo-search-task-input]',
    deleteAllButton: '[data-js-todo-delete-all-button]',
    list: '[data-js-todo-list]',
    item: '[data-js-todo-item]',
    itemCheckbox: '[data-js-todo-item-checkbox]',
    itemLabel: '[data-js-todo-item-label]',
    itemDeleteButton: '[data-js-todo-item-delete-button]',
    emptyMessage: '[data-js-todo-item-empty-message]',
    itemEditButton: '[data-js-todo-item-edit-button]',
    itemEditInput: '[data-js-todo-item-edit-input]',
    itemSaveButton: '[data-js-todo-item-save-button]',
    itemCancelButton: '[data-js-todo-item-cancel-button]',
};

export const STATE_CLASSES = {
    isVisible: 'is-visible',
    isDisappearing: 'is-disappearing',
    isEditing: 'is-editing',
};

export const LOCAL_STORAGE_KEYS = {
    todoItems: 'todo-items'
};