import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    history: [] as any[{}]
}

const histSlice = createSlice({
    name: "history",
    initialState,
    reducers: {

        setHistory: (state, action) => {
            state.history = [...state.history, ...(action.payload?.history ?? [])]
        debugger
        },
    }

})
export const { setHistory } = histSlice.actions
export default histSlice.reducer