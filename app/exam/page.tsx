"use client";

import React, { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/lib/store";
import { decrementTime, completeExam } from "@/lib/store/examSlice";
import { examAPI } from "@/lib/api/exam";
import ExamInterface from "@/components/ExamInterface";
import ExamLayout from "@/components/layout/ExamLayout";
import Head from "next/head";

const ExamPage = () => {
  const router = useRouter();
  const dispatch = useDispatch();
  const { isAuthenticated } = useSelector((state: RootState) => state.auth);
  const { examData, answers, timeRemaining, isExamStarted } = useSelector((state: RootState) => state.exam);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push("/login");
      return;
    }
    if (!examData || !isExamStarted) {
      router.push("/rules");
      return;
    }
  }, [isAuthenticated, examData, isExamStarted]);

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

  if (!isAuthenticated || !examData || !isExamStarted) return null;

  return (
    <>
      <Head>
        <title>MCQ Exam - Online Test Platform</title>
        <meta name="description" content="Take your MCQ exam with timer and question navigation" />
        <meta name="robots" content="noindex, nofollow" />
      </Head>
      <ExamLayout>
        <ExamInterface onSubmitExam={handleSubmitExam} submitting={submitting} formatTime={formatTime} />
      </ExamLayout>
    </>
  );
};

export default ExamPage;