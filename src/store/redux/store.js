import { configureStore } from '@reduxjs/toolkit';
import catalogReducer from './catalogSlice';

// configureStore wires up Redux DevTools + thunk middleware automatically.
export const store = configureStore({
  reducer: { catalog: catalogReducer },
});
