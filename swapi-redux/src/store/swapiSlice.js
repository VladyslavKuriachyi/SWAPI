import { createSlice } from '@reduxjs/toolkit';
import axios from 'axios';

const initialState = {
    people: [],
    loading: false,
    error: null
};

const swapiSlice = createSlice({
    name: 'swapi',
    initialState,
    reducers: {
        fetchStart: (state) => {
            state.loading = true;
            state.error = null;
        },
        fetchSuccess: (state, action) => {
            state.loading = false;
            state.people = action.payload;
        },
        fetchFailure: (state, action) => {
            state.loading = false;
            state.error = action.payload;
        }
    }
});

export const { fetchStart, fetchSuccess, fetchFailure } = swapiSlice.actions;

export const fetchPeople = () => async (dispatch) => {
    dispatch(fetchStart());
    try {
        const response = await axios.get('https://swapi.dev/api/people/');
        dispatch(fetchSuccess(response.data.results));
    } catch (error) {
        dispatch(fetchFailure(error.message));
    }
};

export default swapiSlice.reducer;
