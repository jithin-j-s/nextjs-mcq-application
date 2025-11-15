"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/lib/store";
import { clearAuth } from "@/lib/store/authSlice";
import { authAPI } from "@/lib/api/auth";
import ExamLayout from "@/components/layout/ExamLayout";
import { Box, Typography, Button } from "@mui/material";

const ResultsPage = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  const [examResult, setExamResult] = useState<any>(null);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
      return;
    }

    const result = localStorage.getItem("examResult");
    if (result) {
      setExamResult(JSON.parse(result));
    } else {
      router.push("/rules");
    }
  }, [isAuthenticated]);

  const handleDone = async () => {
    try {
      await authAPI.logout();
      dispatch(clearAuth());
      localStorage.removeItem("examResult");
      router.push("/login");
    } catch (error) {
      console.error("Logout error:", error);
      dispatch(clearAuth());
      localStorage.removeItem("examResult");
      router.push("/login");
    }
  };

  if (!examResult) return null;

  return (
    <ExamLayout>
      <Box sx={{ display: "flex", flexDirection: "column", alignItems: "center", pt: 8, px: 3 }}>
        {/* Marks Obtained Box */}
        <Box
          sx={{
            width: 429,
            height: 150,
            borderRadius: "17.64px",
            background: "linear-gradient(307.95deg, #1C3141 2.54%, #177A9C 79.7%)",
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            position: "relative",
            mb: 6,
          }}
        >
          <Typography
            sx={{
              fontWeight: 500,
              fontSize: "18.81px",
              lineHeight: "100%",
              color: "#FFFFFF",
              mb: 2,
            }}
          >
            Marks Obtained:
          </Typography>
          <Typography
            sx={{
              fontWeight: 500,
              fontSize: "68px",
              lineHeight: "144%",
              color: "#FFFFFF",
            }}
          >
            {examResult.correct || 0}/{examResult.correct + examResult.wrong + examResult.not_attended}
          </Typography>
        </Box>

        {/* Statistics */}
        <Box sx={{ display: "flex", flexDirection: "column", gap: 3, width: 400 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Box
              sx={{
                width: "31px",
                height: "31px",
                bgcolor: "#DDA428",
                borderRadius: "4px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <img src="images/ques-mark.svg" alt="timer" width={12} height={12} />
            </Box>{" "}
            <Typography
              sx={{
                fontWeight: 400,
                fontSize: "18.81px",
                lineHeight: "100%",
                color: "#1C3141",
                flex: 1,
              }}
            >
              Total Questions
            </Typography>
            <Typography sx={{ fontWeight: 700, fontSize: "18.81px", lineHeight: "100%", color: "#1C3141" }}>
              {examResult.correct + examResult.wrong + examResult.not_attended}
            </Typography>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Box
              sx={{
                width: "31px",
                height: "31px",
                bgcolor: "#4CAF50",
                borderRadius: "4px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <img src="images/attend.svg" alt="timer" width={12} height={12} />
            </Box>{" "}
            <Typography
              sx={{
                fontWeight: 400,
                fontSize: "18.81px",
                lineHeight: "100%",
                color: "#1C3141",
                flex: 1,
              }}
            >
              Correct Answers
            </Typography>
            <Typography sx={{ fontWeight: 700, fontSize: "18.81px", lineHeight: "100%", color: "#1C3141" }}>
              {examResult.correct}
            </Typography>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Box
              sx={{
                width: "31px",
                height: "31px",
                bgcolor: "#EE3535",
                borderRadius: "4px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <img src="images/not-attend.svg" alt="timer" width={12} height={12} />
            </Box>{" "}
            <Typography
              sx={{
                fontWeight: 400,
                fontSize: "18.81px",
                lineHeight: "100%",
                color: "#1C3141",
                flex: 1,
              }}
            >
              Incorrect Answers
            </Typography>
            <Typography sx={{ fontWeight: 700, fontSize: "18.81px", lineHeight: "100%", color: "#1C3141" }}>
              {examResult.wrong}
            </Typography>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Box
              sx={{
                width: "31px",
                height: "31px",
                bgcolor: "#5C5C5C",
                borderRadius: "4px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <img src="images/ques-mark.svg" alt="timer" width={12} height={12} />
            </Box>{" "}
            <Typography
              sx={{
                fontWeight: 400,
                fontSize: "18.81px",
                lineHeight: "100%",
                color: "#1C3141",
                flex: 1,
              }}
            >
              Not Attended Questions
            </Typography>
            <Typography sx={{ fontWeight: 700, fontSize: "18.81px", lineHeight: "100%", color: "#1C3141" }}>
              {examResult.not_attended}
            </Typography>
          </Box>
        </Box>

        {/* Done Button */}
        <Button
          onClick={handleDone}
          sx={{
            mt: 6,
            width: 429,
            height: 48,
            borderRadius: "10px",
            bgcolor: "#1C3141",
            color: "#fff",
            fontWeight: 500,
            fontSize: 16,
            textTransform: "none",
            "&:hover": { bgcolor: "#162a36" },
          }}
        >
          Done
        </Button>
      </Box>
    </ExamLayout>
  );
};

export default ResultsPage;
