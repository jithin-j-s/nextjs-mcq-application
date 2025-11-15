"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import AuthLayoutOriginal from "@/components/layout/AuthLayoutOriginal";
import { TextField, Box, Link } from "@mui/material";
import { authAPI } from "@/lib/api/auth";
import { setAuth } from "@/lib/store/authSlice";

const SMSVerifyPage = () => {
  const [otp, setOtp] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [mobile, setMobile] = useState("");
  const router = useRouter();
  const dispatch = useDispatch();

  useEffect(() => {
    const storedMobile = localStorage.getItem("mobile");
    if (!storedMobile) {
      router.push("/login");
      return;
    }
    setMobile(storedMobile);
  }, [router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!otp || otp.length < 4) {
      setError("Please enter a valid OTP");
      return;
    }

    setLoading(true);
    try {
      const response = await authAPI.verifyOTP(mobile, otp);
      if (response.success) {
        if (response.login) {
          dispatch(
            setAuth({
              user: response.user,
              token: response.access_token,
              refreshToken: response.refresh_token,
            })
          );
          router.push("/rules");
        } else {
          router.push("/add-details");
        }
      } else {
        setError(response.message || "Invalid OTP");
      }
    } catch (error: any) {
      setError(error.response?.data?.message || "Failed to verify OTP");
    } finally {
      setLoading(false);
    }
  };

  const handleResendOTP = async () => {
    setError("");
    setLoading(true);
    try {
      const response = await authAPI.sendOTP(mobile);
      setOtp("");
      if (!response.success) {
        setError(response.message || "Failed to resend OTP");
      }
    } catch (error: any) {
      setError(error.response?.data?.message || "Failed to resend OTP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayoutOriginal
      title="Enter the code we texted you"
      subtitle={`We've sent an SMS to ${mobile}`}
      onSubmit={handleSubmit}
      loading={loading}
      termsText="Your 6 digit code is on its way. This can sometimes take a few moments to arrive."
      extraContent={
        <Box sx={{ mt: 1 }}>
          <Link
            component="button"
            type="button"
            onClick={handleResendOTP}
            sx={{
              fontWeight: 600,
              fontSize: "14px",
              lineHeight: "24px",
              letterSpacing: "0px",
              textDecoration: "underline",
              textDecorationStyle: "solid",
              color: "primary.main",
            }}
          >
            Resend OTP
          </Link>
        </Box>
      }
    >
      <TextField
        label="SMS code"
        type="text"
        placeholder="Enter your SMS code"
        value={otp}
        onChange={(e) => setOtp(e.target.value)}
        required
        error={!!error}
        helperText={error}
        fullWidth
      />
    </AuthLayoutOriginal>
  );
};

export default SMSVerifyPage;
