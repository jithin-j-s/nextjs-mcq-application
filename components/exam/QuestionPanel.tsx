import React from "react";
import { Box, Typography, Card, Button, Radio, RadioGroup } from "@mui/material";
import { Question, Answer } from "@/types";

interface QuestionPanelProps {
  currentQuestion: Question;
  currentAnswer: Answer | undefined;
  currentQuestionIndex: number;
  totalQuestions: number;
  onAnswerSelect: (questionId: number, optionId: number) => void;
  onToggleMarkForReview: (questionId: number) => void;
  onQuestionNavigation: (index: number) => void;
  onSubmitExam: () => void;
  onOpenDialog: () => void;
  submitting: boolean;
}

const QuestionPanel: React.FC<QuestionPanelProps> = ({
  currentQuestion,
  currentAnswer,
  currentQuestionIndex,
  totalQuestions,
  onAnswerSelect,
  onToggleMarkForReview,
  onQuestionNavigation,
  onSubmitExam,
  onOpenDialog,
  submitting,
}) => {
  return (
    <Box
      component="main"
      role="main"
      aria-label="Question panel"
      sx={{ width: "70%", height: "100%", overflowY: "auto", pr: 2 }}
    >
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
        <Typography sx={{ fontWeight: 500, fontSize: "18px", color: "#1C3141" }}>MCQ</Typography>
        <Box
          sx={{
            width: 69,
            height: 29,
            borderRadius: 1,
            background: "#FFFFFF",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontWeight: 500,
            fontSize: 14,
            boxShadow: "0 1px 0 rgba(0,0,0,0.04)",
          }}
        >
          <Typography
            sx={{ fontWeight: 500, fontSize: "16px", lineHeight: "100%", letterSpacing: "0%", color: "#1C3141" }}
          >
            {String(currentQuestionIndex + 1).padStart(2, "0")}/{totalQuestions}
          </Typography>
        </Box>
      </Box>

      <Card
        sx={{
          width: "100%",
          minHeight: { xs: 250, md: 315 },
          borderRadius: "8px",
          boxShadow: "0px 0px 12px 4px #00000017",
          p: { xs: 2, md: 3 },
          mb: 3,
          background: "#FFFFFF",
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", mb: 2 }}>
          <Button
            variant="contained"
            onClick={onOpenDialog}
            aria-label="Read comprehensive paragraph"
            sx={{
              width: { xs: "100%", md: 293 },
              height: 44,
              bgcolor: "#177A9C",
              borderRadius: "6px",
              textTransform: "none",
              "&:hover": { bgcolor: "#13667a" },
            }}
          >
            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <img src="/images/text.svg" alt="text icon" width={16} height={16} />
              <Typography sx={{ fontWeight: 500, fontSize: "13.8px", color: "#fff" }}>
                Read Comprehensive Paragraph
              </Typography>
            </Box>
          </Button>
        </Box>

        <Box sx={{ display: "flex", flexDirection: { xs: "column", md: "row" }, gap: 2, alignItems: "flex-start" }}>
          <Box sx={{ flex: 1 }}>
            <Typography
              sx={{
                fontWeight: 500,
                fontSize: { xs: 16, md: 18 },
                color: "#1C3141",
                lineHeight: "140%",
              }}
            >
              {currentQuestion.number}. {currentQuestion.question}
            </Typography>
          </Box>
          {currentQuestion.image && (
            <Box
              sx={{
                width: { xs: "100%", md: 150 },
                height: { xs: 100, md: 150 },
                background: "#F0F0F0",
                borderRadius: 1,
                flexShrink: 0,
              }}
            >
              <Box
                component="img"
                src={currentQuestion.image}
                alt="question"
                sx={{ width: "100%", height: "100%", objectFit: "cover", borderRadius: 1 }}
              />
            </Box>
          )}
        </Box>
      </Card>

      <Typography sx={{ fontWeight: 500, fontSize: 14, color: "#5C5C5C", mb: 1, ml: "14px" }}>
        Choose the answer:
      </Typography>

      <RadioGroup
        role="radiogroup"
        aria-labelledby="question-label"
        value={currentAnswer?.selected_option_id ?? ""}
        onChange={(e) => onAnswerSelect(currentQuestion.question_id, parseInt(e.target.value))}
      >
        {currentQuestion.options.map((option, index) => (
          <Box
            key={option.id}
            sx={{
              width: "100%",
              minHeight: 54,
              border: "1px solid #CECECE",
              borderRadius: "8px",
              display: "flex",
              alignItems: "center",
              px: 2,
              mb: 2,
              background: "#FFFFFF",
            }}
          >
            <Box sx={{ flex: 1 }}>
              <Typography sx={{ fontWeight: 500, fontSize: { xs: 16, md: 18 }, color: "#1C3141" }}>
                {String.fromCharCode(65 + index)}. {option.option}
              </Typography>
            </Box>
            <Box>
              <Radio
                value={option.id}
                checked={currentAnswer?.selected_option_id === option.id}
                onChange={() => onAnswerSelect(currentQuestion.question_id, option.id)}
                sx={{ color: "#1C3141", "&.Mui-checked": { color: "#1C3141" } }}
              />
            </Box>
          </Box>
        ))}
      </RadioGroup>

      <Box sx={{ display: "flex", flexDirection: { xs: "column", sm: "row" }, gap: 2, mt: 4, width: "100%" }}>
        <Button
          onClick={() => onToggleMarkForReview(currentQuestion.question_id)}
          sx={{
            flex: 1,
            height: 46,
            borderRadius: "6px",
            background: "#800080",
            color: "#fff",
            fontSize: { xs: 14, md: 16 },
            fontWeight: 500,
            textTransform: "none",
            "&:hover": { background: "#6b006b" },
          }}
        >
          Mark for review
        </Button>
        <Button
          onClick={() => onQuestionNavigation(currentQuestionIndex - 1)}
          disabled={currentQuestionIndex === 0}
          sx={{
            flex: 1,
            height: 46,
            borderRadius: "6px",
            background: "#CECECE",
            color: "#1C3141",
            fontSize: { xs: 14, md: 16 },
            fontWeight: 500,
            textTransform: "none",
            "&:hover": { background: "#b8b8b8" },
          }}
        >
          Previous
        </Button>
        <Button
          onClick={() =>
            currentQuestionIndex === totalQuestions - 1
              ? onSubmitExam()
              : onQuestionNavigation(currentQuestionIndex + 1)
          }
          disabled={submitting}
          sx={{
            flex: 1,
            height: 46,
            borderRadius: "6px",
            background: "#1C3141",
            color: "#fff",
            fontSize: { xs: 14, md: 16 },
            fontWeight: 500,
            textTransform: "none",
            "&:hover": { background: "#162a36" },
          }}
        >
          {currentQuestionIndex === totalQuestions - 1 ? "Submit" : "Next"}
        </Button>
      </Box>
    </Box>
  );
};

export default QuestionPanel;
