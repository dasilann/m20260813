import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    prompt:""
}

const aiSlice = createSlice({
    name: "ai",
    initialState,
    reducers: {
        setPrompt: (state, action) => {
            state.prompt = action.payload }
        },
    })

export const { setPrompt } = aiSlice.actions
export default aiSlice.reducer