import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import api from '../api';

// Thunks (exemple pour update couleur)
export const updateUserApi = createAsyncThunk(
  'user/updateUserApi',
  async ({ id, data }) => {
    const res = await api.put(`/${id}`, data);
    return res.data;
  }
);

const initialState = {
  current: null,
  token: null,
  status: 'idle',
  error: null
};

const userSlice = createSlice({
  name: 'user',
  initialState,
  reducers: {
    setUser(state, action) {
      state.current = action.payload;
    },
    clearUser(state) {
      state.current = null;
    },
    changeColor(state, action) {
      if (state.current) state.current.couleur = action.payload;
    }
  },
  extraReducers: (builder) => {
    builder
      .addCase(updateUserApi.fulfilled, (state, action) => {
        state.current = action.payload;
      });
  }
});

export const { setUser, clearUser, changeColor } = userSlice.actions;
export default userSlice.reducer;