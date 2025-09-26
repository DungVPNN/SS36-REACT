
import { configureStore } from "@reduxjs/toolkit";
import counterReducer from "./counterSlice";
import randomReducer from "./randomSlice";
import themeReducer from "./themeSlice";  
import viewReducer from "./viewSlice";
import menuReducer from "./menuSlice";
import languageReducer from "./languageSlice";
export const store = configureStore({
  reducer: {
    counter: counterReducer,
    random: randomReducer,
    theme: themeReducer, 
    view: viewReducer,
    menu: menuReducer,
    language: languageReducer,
  },
});

export type RootState = ReturnType<typeof store.getState>;
export type AppDispatch = typeof store.dispatch;
