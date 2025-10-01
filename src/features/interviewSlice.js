import { createAsyncThunk, createSlice } from '@reduxjs/toolkit';
import { evaluateAnswerAPI, generateQuestionAPI, generateSummaryAPI } from '../api/interviewApi';

export const generateQuestion = createAsyncThunk('interview/generateQuestion', async (level) => {
  return await generateQuestionAPI(level);
});

export const evaluateAnswer = createAsyncThunk('interview/evaluateAnswer', async (payload) => {
  return await evaluateAnswerAPI(payload);
});

export const generateSummary = createAsyncThunk('interview/generateSummary', async (candidateData) => {
    return await generateSummaryAPI(candidateData);
});


const initialState = {
  status: 'idle', 
  loading: false,
  error: null,
  candidateDetails: { name: '', email: '', phone: '' },
  questions: [],
  answers: [],
  currentQuestionIndex: 0,
  finalSummary: null,
  finalScore: 0,
};

const interviewSlice = createSlice({
  name: 'interview',
  initialState,
  reducers: {
    setCandidateDetails: (state, action) => {
      state.candidateDetails = { ...state.candidateDetails, ...action.payload };
    },
    startInterviewProcess: (state) => {
      if (!state.candidateDetails.name || !state.candidateDetails.email || !state.candidateDetails.phone) {
        state.status = 'collecting-info';
      } else {
        state.status = 'active';
      }
    },
    resetInterview: () => initialState,
  },
  extraReducers: (builder) => {
    builder
      .addCase(generateQuestion.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(generateQuestion.fulfilled, (state, action) => {
        state.loading = false;
        state.questions.push(action.payload);
      })
      .addCase(generateQuestion.rejected, (state, action) => {
        state.loading = false;
        state.error = action.error.message;
        state.questions.push({
            question: "Error: Could not generate a question. Please proceed to the next one.",
            answer: "N/A"
        });
      })
      .addCase(evaluateAnswer.pending, (state) => {
        state.loading = true;
      })
      .addCase(evaluateAnswer.fulfilled, (state, action) => {
        state.loading = false;
        state.answers.push(action.payload);
        state.currentQuestionIndex += 1;
      })
      .addCase(evaluateAnswer.rejected, (state, action) => {
          state.loading = false;
          state.error = action.error.message;
          state.answers.push({ score: 0, feedback: "Error evaluating answer."});
          state.currentQuestionIndex += 1;
      })
      .addCase(generateSummary.pending, (state) => {
          state.loading = true;
      })
      .addCase(generateSummary.fulfilled, (state, action) => {
          state.loading = false;
          state.status = 'finished';
          state.finalSummary = action.payload.summary || action.payload;
          state.finalScore = action.payload.finalScore;
      })
      .addCase(generateSummary.rejected, (state, action) => {
          state.loading = false;
          state.status = 'finished'; 
          state.error = action.error.message;
          state.finalSummary = "Could not generate summary due to an error.";
          state.finalScore = state.answers.reduce((acc, a) => acc + (a.score || 0), 0) / state.answers.length || 0;
      });
  },
});

export const { setCandidateDetails, startInterviewProcess, resetInterview } = interviewSlice.actions;
export default interviewSlice.reducer;