"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/lib/store";
import ExamLayout from "@/components/layout/ExamLayout";
import { examAPI } from "@/lib/api/exam";
import {
  setExamData,
  startExam,
  setCurrentQuestion,
  setAnswer,
  decrementTime,
  completeExam,
} from "@/lib/store/examSlice";

import { Box, Typography, Card, Divider, Button } from "@mui/material";
import ExamInterface from "@/components/ExamInterface";

const RulesPage = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);

  const [examInfo, setExamInfo] = useState<any>(null);
  const [loading, setLoading] = useState(true);
  const [examStarted, setExamStarted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const { examData, currentQuestionIndex, answers, timeRemaining, isExamStarted } = useSelector(
    (state: RootState) => state.exam
  );

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
      return;
    }

    fetchExamData();
  }, [isAuthenticated]);

  useEffect(() => {
    let timer: NodeJS.Timeout;
    if (isExamStarted && timeRemaining > 0) {
      timer = setInterval(() => {
        dispatch(decrementTime());
      }, 1000);
    } else if (timeRemaining === 0 && isExamStarted) {
      handleSubmitExam();
    }
    return () => clearInterval(timer);
  }, [isExamStarted, timeRemaining, dispatch]);

  const fetchExamData = async () => {
    try {
      const response = await examAPI.getQuestions();
      if (response.success) {
        setExamInfo(response);
        dispatch(setExamData(response));
      }
    } finally {
      setLoading(false);
    }
  };

  const handleStartTest = () => {
    dispatch(startExam());
    router.push("/exam");
  };

  const handleSubmitExam = async () => {
    setSubmitting(true);
    try {
      const response = await examAPI.submitAnswers(answers);
      if (response.success) {
        dispatch(completeExam());
        localStorage.setItem("examResult", JSON.stringify(response));
        router.push("/results");
      }
    } catch (error) {
      console.error("Failed to submit exam:", error);
    } finally {
      setSubmitting(false);
    }
  };

  const formatTime = (seconds: number) => {
    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = seconds % 60;
    return `${minutes.toString().padStart(2, "0")}:${remainingSeconds.toString().padStart(2, "0")}`;
  };

  if (loading) {
    return (
      <ExamLayout>
        <Box display="flex" justifyContent="center" alignItems="center" minHeight="400px">
          <Box className="animate-spin rounded-full h-32 w-32 border-b-2 border-blue-600"></Box>
        </Box>
      </ExamLayout>
    );
  }

  return (
    <ExamLayout>
      <Box sx={{ width: "100%", textAlign: "center", mt: 4 }}>
        {/* PAGE TITLE */}
        <Typography
          sx={{
            fontSize: "28px",
            fontWeight: 600,
            color: "#1C3141",
            mb: 4,
          }}
        >
          MCQ
        </Typography>

        {/* DARK CARD */}
        <Card
          sx={{
            width: 682,
            height: 135.85,
            mx: "auto",
            borderRadius: "7.9px",
            backgroundColor: "#1C3141",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-evenly",
            p: "22px 10px",
          }}
        >
          {/* TOTAL MCQ */}
          <Box textAlign="center">
            <Typography
              sx={{
                color: "#FFFFFF",

                fontWeight: 600,
                fontSize: "15.82px",
                lineHeight: "144%",
              }}
            >
              Total MCQ’s
            </Typography>

            <Typography
              sx={{
                color: "#FFFFFF",

                fontWeight: 400,
                fontSize: "42.19px",
                lineHeight: "144%",
                mt: 1,
              }}
            >
              {examInfo?.questions_count}
            </Typography>
          </Box>

          <Divider orientation="vertical" flexItem sx={{ opacity: 0.4, bgcolor: "#FFFFFF" }} />

          {/* TOTAL MARKS */}
          <Box textAlign="center">
            <Typography
              sx={{
                color: "#FFFFFF",

                fontWeight: 600,
                fontSize: "15.82px",
                lineHeight: "144%",
              }}
            >
              Total marks
            </Typography>

            <Typography
              sx={{
                color: "#FFFFFF",

                fontWeight: 400,
                fontSize: "42.19px",
                lineHeight: "144%",
                mt: 1,
              }}
            >
              {examInfo?.total_marks}
            </Typography>
          </Box>

          <Divider orientation="vertical" flexItem sx={{ opacity: 0.4, bgcolor: "#FFFFFF" }} />

          {/* TOTAL TIME */}
          <Box textAlign="center">
            <Typography
              sx={{
                color: "#FFFFFF",

                fontWeight: 600,
                fontSize: "15.82px",
                lineHeight: "144%",
              }}
            >
              Total time
            </Typography>

            <Typography
              sx={{
                color: "#FFFFFF",

                fontWeight: 400,
                fontSize: "42.19px",
                lineHeight: "144%",
                mt: 1,
              }}
            >
              {examInfo?.total_time}:00
            </Typography>
          </Box>
        </Card>

        {/* INSTRUCTIONS */}
        <Box
          sx={{
            width: 680,
            mx: "auto",
            mt: 4,
            textAlign: "left",

            color: "#1C3141",
          }}
        >
          <Typography
            sx={{
              fontSize: "16px",
              fontWeight: 600,
              mb: 2,
              color: "#1C3141",
            }}
          >
            Instructions:
          </Typography>

          <Box
            sx={{
              fontSize: "15px",
              lineHeight: "154%",
              color: "#1C3141",
              "& ol": {
                paddingLeft: "20px",
                listStyleType: "decimal",
              },
              "& li": {
                marginBottom: "8px",
              },
            }}
            dangerouslySetInnerHTML={{ __html: examInfo?.instruction }}
          />
        </Box>

        {/* START TEST BUTTON */}
        <Button
          variant="contained"
          onClick={handleStartTest}
          sx={{
            mt: 5,
            width: 361,
            height: 48,
            borderRadius: "10px",
            fontSize: "16px",

            backgroundColor: "#1C3141",
            textTransform: "none",
            "&:hover": { backgroundColor: "#162A36" },
          }}
        >
          Start Test
        </Button>
      </Box>
    </ExamLayout>
  );
};

export default RulesPage;
