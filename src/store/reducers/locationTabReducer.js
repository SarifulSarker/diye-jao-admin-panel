import { createSlice } from "@reduxjs/toolkit";

const initState = {
  activeTabPersist: "category",
};

const locationTabSlice = createSlice({
  name: "locationTab",
  initialState: initState,
  reducers: {
    setLocationTab: (state, action) => {
      state.activeTabPersist = action.payload.activeTab;
    },
  },
});

export const locationTabActions = locationTabSlice.actions;
export default locationTabSlice.reducer;
