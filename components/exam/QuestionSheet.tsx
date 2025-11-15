import React from "react";
import { Box, Typography, Button, Avatar } from "@mui/material";
import { ExamData, Answer } from "@/types";

interface QuestionSheetProps {
  examData: ExamData;
  answers: Answer[];
  currentQuestionIndex: number;
  timeRemaining: number;
  formatTime: (seconds: number) => string;
  onQuestionNavigation: (index: number) => void;
  getNumberStyles: (index: number) => { bg: string; border: string; color: string };
}

const QuestionSheet: React.FC<QuestionSheetProps> = ({
  examData,
  answers,
  currentQuestionIndex,
  timeRemaining,
  formatTime,
  onQuestionNavigation,
  getNumberStyles,
}) => {
  const gridTemplate = { xs: "repeat(5, 1fr)", md: "repeat(10, 1fr)" };

  return (
    <Box sx={{ width: "40%", height: "100%", overflowY: "auto", p: 2, position: "relative" }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", mb: 2 }}>
        <Typography sx={{ fontWeight: 500, fontSize: 16, color: "#1C3141" }}>Question No. Sheet:</Typography>
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Typography sx={{ fontWeight: 500, fontSize: 16, color: "#1C3141" }}>Remaining Time:</Typography>
          <Box
            sx={{
              width: 96,
              height: 29.86,
              borderRadius: "6px",
              background: "#1C3141",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              color: "#fff",
              fontFamily: "Manrope",
              fontWeight: 600,
              fontSize: 17,
              px: "4.27px",
              py: "6.4px",
              gap: "7.46px",
            }}
          >
            <img src="images/timer.svg" alt="timer" width={12} height={12} />
            {formatTime(timeRemaining)}
          </Box>
        </Box>
      </Box>

      <Box sx={{ display: "grid", gridTemplateColumns: gridTemplate, gap: 1, mb: 3 }}>
        {examData.questions.map((_, index) => {
          const styles = getNumberStyles(index);
          return (
            <Button
              key={index}
              onClick={() => onQuestionNavigation(index)}
              sx={{
                width: "100%",
                aspectRatio: "1 / 1",
                minWidth: 0,
                borderRadius: "6px",
                background: styles.bg,
                border: styles.border,
                color: styles.color,
                fontWeight: 600,
                fontSize: { xs: 12, md: 14 },
                boxShadow: "none",
                "&:hover": { transform: "none" },
              }}
            >
              {index + 1}
            </Button>
          );
        })}
      </Box>

      <Box sx={{ position: "sticky", bottom: 8, pt: 1, background: "transparent" }}>
        <Box sx={{ display: "flex", gap: 4, alignItems: "center", flexWrap: "wrap" }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Box
              sx={{ width: 16, height: 16, background: "#4CAF50", border: "1px solid #4CAF50", borderRadius: "3.4px" }}
            />
            <Typography sx={{ fontWeight: 500, fontSize: 13, color: "#1C3141" }}>Attended</Typography>
          </Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Box
              sx={{ width: 16, height: 16, background: "#EE3535", border: "1px solid #CECECE", borderRadius: "3.4px" }}
            />
            <Typography sx={{ fontWeight: 500, fontSize: 13, color: "#1C3141" }}>Not Attended</Typography>
          </Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Box
              sx={{ width: 16, height: 16, background: "#800080", border: "1px solid #800080", borderRadius: "3.4px" }}
            />
            <Typography sx={{ fontWeight: 500, fontSize: 13, color: "#1C3141" }}>Marked For Review</Typography>
          </Box>
          <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
            <Box
              sx={{ width: 16, height: 16, background: "#FFFFFF", border: "4px solid #800080", borderRadius: "3.4px" }}
            />
            <Typography sx={{ fontWeight: 500, fontSize: 13, color: "#1C3141" }}>
              Answered and Marked For Review
            </Typography>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default QuestionSheet;
