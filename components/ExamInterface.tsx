// components/exam/ExamInterface.tsx
"use client";

import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/lib/store";
import { setCurrentQuestion, setAnswer, toggleMarkForReview } from "@/lib/store/examSlice";
import { Box } from "@mui/material";
import QuestionPanel from "./exam/QuestionPanel";
import QuestionSheet from "./exam/QuestionSheet";
import ComprehensionDialog from "./exam/ComprehensionDialog";
import SubmitConfirmationDialog from "./exam/SubmitConfirmationDialog";

type Props = {
  onSubmitExam: () => void;
  submitting: boolean;
  formatTime: (seconds: number) => string;
};

const ExamInterface: React.FC<Props> = ({ onSubmitExam, submitting, formatTime }) => {
  const dispatch = useDispatch();
  const { examData, currentQuestionIndex, answers, timeRemaining } = useSelector((state: RootState) => state.exam);

  const [dialogOpen, setDialogOpen] = useState(false);
  const [submitDialogOpen, setSubmitDialogOpen] = useState(false);

  if (!examData) return null;

  const currentQuestion = examData.questions[currentQuestionIndex];
  const currentAnswer = answers.find((a) => a.question_id === currentQuestion.question_id);

  const handleAnswerSelect = (questionId: number, optionId: number) => {
    dispatch(setAnswer({ questionId, optionId }));
  };

  const handleQuestionNavigation = (index: number) => {
    if (index < 0) return;
    if (index >= examData.questions.length) return;
    dispatch(setCurrentQuestion(index));
  };

  const handleToggleMarkForReview = (questionId: number) => {
    dispatch(toggleMarkForReview({ questionId }));
  };

  // helper to compute button style for right-side numbers
  const getNumberStyles = (index: number) => {
    const q = examData.questions[index];
    const ans = answers.find((a) => a.question_id === q.question_id);
    const answered = !!(ans && ans.selected_option_id);
    const marked = ans?.marked_for_review || false;
    const visited = ans?.visited || false;
    const current = index === currentQuestionIndex;

    // Current question always has dark border
    if (current) {
      return {
        bg: "#FFFFFF",
        border: "2px solid #1C3141",
        color: "#1C3141"
      };
    }

    // Answered and marked for review
    if (answered && marked) {
      return {
        bg: "#FFFFFF",
        border: "4px solid #800080",
        color: "#1C3141"
      };
    }

    // Only answered (attended)
    if (answered && !marked) {
      return {
        bg: "#4CAF50",
        border: "1px solid #4CAF50",
        color: "#ffffff"
      };
    }

    // Only marked for review (not answered)
    if (marked && !answered) {
      return {
        bg: "#800080",
        border: "1px solid #800080",
        color: "#ffffff"
      };
    }

    // Visited but not answered (not attended)
    if (visited && !answered && !marked) {
      return {
        bg: "#EE3535",
        border: "1px solid #EE3535",
        color: "#ffffff"
      };
    }

    // Default: not visited
    return {
      bg: "#FFFFFF",
      border: "1px solid #CECECE",
      color: "#1C3141"
    };
  };

  return (
    <Box sx={{ width: "100%", height: "calc(100vh - 90px)", p: 3, backgroundColor: "#F4FCFF" }}>
      <Box sx={{ display: "flex", width: "100%", height: "100%", gap: 3 }}>
        <QuestionPanel
          currentQuestion={currentQuestion}
          currentAnswer={currentAnswer}
          currentQuestionIndex={currentQuestionIndex}
          totalQuestions={examData.questions.length}
          onAnswerSelect={handleAnswerSelect}
          onToggleMarkForReview={handleToggleMarkForReview}
          onQuestionNavigation={handleQuestionNavigation}
          onSubmitExam={() => setSubmitDialogOpen(true)}
          onOpenDialog={() => setDialogOpen(true)}
          submitting={submitting}
        />
        <QuestionSheet
          examData={examData}
          answers={answers}
          currentQuestionIndex={currentQuestionIndex}
          timeRemaining={timeRemaining}
          formatTime={formatTime}
          onQuestionNavigation={handleQuestionNavigation}
          getNumberStyles={getNumberStyles}
        />
      </Box>
      <ComprehensionDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        comprehension={currentQuestion.comprehension}
      />
      <SubmitConfirmationDialog
        open={submitDialogOpen}
        onClose={() => setSubmitDialogOpen(false)}
        onConfirm={() => { setSubmitDialogOpen(false); onSubmitExam(); }}
        answers={answers}
        totalQuestions={examData.questions.length}
        timeRemaining={timeRemaining}
        formatTime={formatTime}
      />
    </Box>
  );
};

export default ExamInterface;
