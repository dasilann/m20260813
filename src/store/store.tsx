import { configureStore } from "@reduxjs/toolkit";
//import coins           from "../slices/coinSlice.tsx";
import kods             from "../slices/kodsSlice";
import ai               from "../slices/aiSlice";
import hist             from "../slices/histSlice";
const logger = (storeAPI: any) => (next: any) => (action: any) => {
  console.log("dispatching action:", action);
  const result = next(action);
  console.log("next state:", storeAPI.getState());
  return result;
};

export const store = configureStore({
  reducer: {
    kods          : kods,
    ai            : ai,
    hist          : hist,

  },
  middleware: (getDefaultMiddleware) =>
  getDefaultMiddleware().concat(logger),
});

//export default store;

export type RootState = ReturnType<typeof store.getState>
export type AppDispatch = typeof store.dispatch