import { configureStore } from "@reduxjs/toolkit";
import kodslice from "./slices/kodsSlice";

const store = configureStore({
  reducer: {
    kodslice: kodslice
  },
});

export default store;

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;