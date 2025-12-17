import { configureStore } from '@reduxjs/toolkit';
import swapiReducer from './swapiSlice.js';
import todoReducer from './todoSlice.js';

export const store = configureStore({
    reducer: {
        swapi: swapiReducer,
        todo: todoReducer,
    },
});
