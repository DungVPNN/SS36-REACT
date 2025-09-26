import  { createSlice } from "@reduxjs/toolkit";
import type  {  PayloadAction } from "@reduxjs/toolkit";
interface LanguageState {
  current: string; 
}

const initialState: LanguageState = {
  current: "vi", 
};

const languageSlice = createSlice({
  name: "language",
  initialState,
  reducers: {
    setLanguage: (state, action: PayloadAction<string>) => {
      state.current = action.payload;
    },
    resetLanguage: (state) => {
      state.current = "vi"; 
    },
  },
});

export const { setLanguage, resetLanguage } = languageSlice.actions;
export default languageSlice.reducer;
