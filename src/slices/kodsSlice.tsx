import { createSlice } from "@reduxjs/toolkit"

const initialState = {
    drinks: [] as any[]
}

const kodsSlice = createSlice({
    name: "kods",
    initialState,
    reducers: {
        setKods: (state, action) => {
            state.drinks = action.payload?.drinks ?? []
        },
    }
})
export const { setKods } = kodsSlice.actions
export default kodsSlice.reducer