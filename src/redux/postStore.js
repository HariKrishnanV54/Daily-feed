import { configureStore } from '@reduxjs/toolkit';
import postReducer from './slices/postSlice';

export const postStore = configureStore({
  reducer: {
    posts: postReducer,
  },
});

export default postStore;