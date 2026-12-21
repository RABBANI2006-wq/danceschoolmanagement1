import { createAsyncThunk, createSelector, createSlice } from '@reduxjs/toolkit';
import { fetchClassCatalog } from '../../api/mockApi';
import { toUserMessage } from '../../utils/errors';

// ---- Redux Toolkit ------------------------------------------------------------
// createAsyncThunk generates pending / fulfilled / rejected actions for us.
export const fetchCatalog = createAsyncThunk(
  'catalog/fetch',
  async (_, { getState, rejectWithValue }) => {
    try {
      return await fetchClassCatalog({ simulateFailure: getState().catalog.simulateFailure });
    } catch (err) {
      return rejectWithValue(toUserMessage(err));
    }
  },
  // Skip the call when one is already in flight (prevents double-fetch on double click).
  { condition: (_, { getState }) => getState().catalog.status !== 'loading' }
);

const catalogSlice = createSlice({
  name: 'catalog',
  initialState: { items: [], status: 'idle', error: null, style: 'All', query: '', simulateFailure: false },
  reducers: {
    setStyle: (state, action) => { state.style = action.payload; },   // Immer lets us "mutate"
    setQuery: (state, action) => { state.query = action.payload; },
    toggleFailure: (state) => { state.simulateFailure = !state.simulateFailure; },
    reset: (state) => { state.items = []; state.status = 'idle'; state.error = null; },
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchCatalog.pending, (state) => { state.status = 'loading'; state.error = null; })
      .addCase(fetchCatalog.fulfilled, (state, action) => { state.status = 'succeeded'; state.items = action.payload; })
      .addCase(fetchCatalog.rejected, (state, action) => {
        state.status = 'failed';
        state.error = action.payload || action.error.message;
      });
  },
});

export const { setStyle, setQuery, toggleFailure, reset } = catalogSlice.actions;
export default catalogSlice.reducer;

// Memoised selector: only recomputes when items / style / query change.
export const selectCatalog = (state) => state.catalog;
export const selectVisibleClasses = createSelector([selectCatalog], ({ items, style, query }) =>
  items.filter(
    (c) => (style === 'All' || c.style === style) && c.title.toLowerCase().includes(query.trim().toLowerCase())
  )
);
