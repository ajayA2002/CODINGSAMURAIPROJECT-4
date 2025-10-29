import {createSlice, nanoid } from '@reduxjs/toolkit';

const initialState = {
    todos: [{id: 1, text: "Hello world", isEditable: false}]
}

export const todoSlice = createSlice({
    name: 'todo',
    initialState,
    reducers: {
        addTodo: (state, action) => {
            const todo = {
                id: nanoid(), 
                text: action.payload,
                isEditable: false  // New todos are not editable by default
            }
            state.todos.push(todo)
        },
        removeTodo: (state, action) => {
            state.todos = state.todos.filter((todo) => todo.id !== action.payload)
        },
        // NEW: Read/Get a single todo by ID
        readTodo: (state, action) => {
            // Returns the todo (Redux Toolkit handles immutability)
            return state.todos.find((todo) => todo.id === action.payload)
        },
        // NEW: Update todo text and toggle edit mode
        updateTodo: (state, action) => {
            const { id, text } = action.payload;
            const todo = state.todos.find((todo) => todo.id === id);
            if (todo) {
                todo.text = text;
                todo.isEditable = false;  // Exit edit mode after update
            }
        },
        // NEW: Toggle edit mode for a todo
        toggleEditMode: (state, action) => {
            const todo = state.todos.find((todo) => todo.id === action.payload);
            if (todo) {
                todo.isEditable = !todo.isEditable;
            }
        }
    }
})

export const {addTodo, removeTodo, readTodo, updateTodo, toggleEditMode} = todoSlice.actions

export default todoSlice.reducer