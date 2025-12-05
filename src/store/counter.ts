import { createAction, createAsyncThunk, createReducer, createSelector, createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from ".";
import { getTodos } from "../todo.service";



const initialState = {
    value: 0,
    loading: false
}

export const ciccio = createAction('ciccio/ciao');


export const getCountRemoteThunk = createAsyncThunk<number, string>('counter/remote', async (a, b) => {
    console.log('params', b.getState())
    const todos = await getTodos();
    return todos.length;
})


export const counterSlice = createSlice({
    name: 'counter', 
    initialState,
    reducers: {
        increment: s => {
            s.value++;
        },
        decrement: s => {
            s.value--;
        },
        set: (s, {payload}: PayloadAction<{value: number}>) => {
            s.value = payload.value
        }
    },
    selectors: {
        pippo: s => s.value
    },
    extraReducers: b => b
        .addCase(ciccio, s => {s.value = 42;})
        .addAsyncThunk(getCountRemoteThunk, {
            pending: s => {
                s.loading = true;
            },
            fulfilled: (s, a) => {
                s.value = a.payload;
                s.loading = false;
            }, 
            rejected: () => {
                console.log('ciao')
            }
        })
});

export const totalReducer = createReducer({total: 0}, b => {
    b.addCase(counterSlice.actions.decrement, s => {
        s.total--;
    })
});

const rootSelector = (state: RootState) => state; 


export const counterValueSelector = createSelector(rootSelector, s => s.counter.value);