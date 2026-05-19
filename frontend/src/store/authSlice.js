import { createSlice } from "@reduxjs/toolkit";


const initialState = {
  state: false,
  userData: null,
};

const authSlice = createSlice({
  name: "auth",
  initialState,
  reducers: {
    login: (state, action) => {
      state.userData = action.payload;
      state.state = true;
    },
    logout: (state) => {
      state.userData = null;
      state.state = false;
    },
  },
});

export const { login, logout } = authSlice.actions;
export default authSlice;
