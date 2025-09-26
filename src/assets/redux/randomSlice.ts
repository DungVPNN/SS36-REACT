
import { createSlice } from "@reduxjs/toolkit";

interface RandomState {
  numbers: number[];
}

const initialState: RandomState = {
  numbers: [],
};

const randomSlice = createSlice({
  name: "random",
  initialState,
  reducers: {
    generateRandom: (state) => {
      state.numbers = Array.from({ length: 4 }, () =>
        Math.floor(Math.random() * 11)
      );
    },
  },
});

export const { generateRandom } = randomSlice.actions;
export default randomSlice.reducer;
