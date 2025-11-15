import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import { ExamData, Answer } from '@/types';

interface ExamState {
  examData: ExamData | null;
  currentQuestionIndex: number;
  answers: Answer[];
  timeRemaining: number;
  isExamStarted: boolean;
  isExamCompleted: boolean;
}

const initialState: ExamState = {
  examData: null,
  currentQuestionIndex: 0,
  answers: [],
  timeRemaining: 0,
  isExamStarted: false,
  isExamCompleted: false,
};

const examSlice = createSlice({
  name: 'exam',
  initialState,
  reducers: {
    setExamData: (state, action: PayloadAction<ExamData>) => {
      state.examData = action.payload;
      state.timeRemaining = action.payload.total_time * 60; // Convert to seconds
      state.answers = action.payload.questions.map(q => ({
        question_id: q.question_id,
        selected_option_id: null,
        marked_for_review: false,
        visited: false,
      }));
    },
    startExam: (state) => {
      state.isExamStarted = true;
      // Mark first question as visited when exam starts
      if (state.answers.length > 0) {
        state.answers[0].visited = true;
      }
    },
    setCurrentQuestion: (state, action: PayloadAction<number>) => {
      state.currentQuestionIndex = action.payload;
      // Mark current question as visited
      const answerIndex = state.answers.findIndex(a => a.question_id === state.examData?.questions[action.payload]?.question_id);
      if (answerIndex !== -1) {
        state.answers[answerIndex].visited = true;
      }
    },
    setAnswer: (state, action: PayloadAction<{ questionId: number; optionId: number | null }>) => {
      const answerIndex = state.answers.findIndex(a => a.question_id === action.payload.questionId);
      if (answerIndex !== -1) {
        state.answers[answerIndex].selected_option_id = action.payload.optionId;
      }
    },
    decrementTime: (state) => {
      if (state.timeRemaining > 0) {
        state.timeRemaining -= 1;
      }
    },
    completeExam: (state) => {
      state.isExamCompleted = true;
    },
    toggleMarkForReview: (state, action: PayloadAction<{ questionId: number }>) => {
      const answerIndex = state.answers.findIndex(a => a.question_id === action.payload.questionId);
      if (answerIndex !== -1) {
        state.answers[answerIndex].marked_for_review = !state.answers[answerIndex].marked_for_review;
      }
    },
    resetExam: (state) => {
      return initialState;
    },
  },
});

export const {
  setExamData,
  startExam,
  setCurrentQuestion,
  setAnswer,
  decrementTime,
  completeExam,
  toggleMarkForReview,
  resetExam,
} = examSlice.actions;

export default examSlice.reducer;