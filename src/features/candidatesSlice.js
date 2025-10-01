import { createSlice } from '@reduxjs/toolkit';

const initialState = {
  list: [],
  selectedCandidateEmail: null,
  searchTerm: '',
  sortOrder: 'none', 
};

const candidatesSlice = createSlice({
  name: 'candidates',
  initialState,
  reducers: {
    addCandidateResult: (state, action) => {
      const newCandidate = action.payload;
      
      if (!newCandidate || !newCandidate.details || !newCandidate.details.email) {
        console.error("Attempted to add an invalid candidate result.", newCandidate);
        return; 
      }

      const existingIndex = state.list.findIndex(c => c.details.email === newCandidate.details.email);
      if (existingIndex > -1) {
          state.list[existingIndex] = newCandidate;
      } else {
          state.list.push(newCandidate);
      }
    },
    setSelectedCandidate: (state, action) => {
      state.selectedCandidateEmail = action.payload;
    },
    clearSelectedCandidate: (state) => {
        state.selectedCandidateEmail = null;
    },
    setSearchTerm: (state, action) => {
        state.searchTerm = action.payload;
    },
    setSortOrder: (state, action) => {
        state.sortOrder = action.payload;
    }
  },
});

export const { 
    addCandidateResult, 
    setSelectedCandidate, 
    clearSelectedCandidate,
    setSearchTerm,
    setSortOrder
} = candidatesSlice.actions;

export default candidatesSlice.reducer;