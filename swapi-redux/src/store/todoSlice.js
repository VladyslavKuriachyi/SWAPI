import { createSlice } from '@reduxjs/toolkit';

const initialState = {
    todos: []
};

const todoSlice = createSlice({
    name: 'todo',
    initialState,
    reducers: {
        addTodo: (state, action) => {
            state.todos.push(action.payload);
        },
        clearTodos: (state) => {
            state.todos = [];
        }
    }
});

export const { addTodo, clearTodos } = todoSlice.actions;
export default todoSlice.reducer;
