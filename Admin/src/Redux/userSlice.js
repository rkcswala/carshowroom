
import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  email: '',
  password: '',
 
};

const userSlice = createSlice({
  name: 'Admin',
  initialState,

  reducers: {

    adminLogin: (state, action) => {
      state.email = action.payload.email;
      state.password = action.payload.password;
    },

    logout: (state) => {
      state.email = '';
      state.password = '';
    }
  }
});

export const { adminLogin, logout } = userSlice.actions;

export default userSlice.reducer;
