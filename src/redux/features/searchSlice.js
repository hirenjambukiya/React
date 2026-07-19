import { createSlice } from "@reduxjs/toolkit";

export const search = createSlice({
  name: "search",
  initialState: {
    query: "",
    activeTab: "photo",
    results: [],
    loding: false,
    error: null,
  },
  reducers: {
    setQuery(state, action) {
      state.query = action.payload;
    },
    setActiveTabs(state, action) {
      state.activeTab = action.payload;
    },
    setLoading(state) {
      state.loding = true;
      state.error = null;
    },
    setResults(state, action) {
      state.results = action.payload;
      state.loding = false;
    },
    setError(state, action) {
      state.error = action.payload;
      state.loding = false;
    },
    clearResult(state) {
      state.results = [];
    },
  },
});

export const {
  setActiveTabs,
  setError,
  setLoading,
  setQuery,
  setResults,
  clearResult,
} = search.actions;
export default search.reducer;
