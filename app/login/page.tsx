"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import AuthLayoutOriginal from "@/components/layout/AuthLayoutOriginal";
import { TextField, Select, MenuItem, FormControl, InputLabel, Box, InputAdornment } from "@mui/material";
import { authAPI } from "@/lib/api/auth";

const LoginPage = () => {
  const [mobile, setMobile] = useState("");
  const [loading, setLoading] = useState(false);
  const [countryCode] = useState("+91");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!mobile || mobile.length < 10) {
      setError("Please enter a valid mobile number");
      return;
    }

    setLoading(true);
    try {
      const response = await authAPI.sendOTP(countryCode + mobile);
      if (response.success) {
        localStorage.setItem("mobile", countryCode + mobile);
        router.push("/sms-verify");
      } else {
        setError(response.message || "Failed to send OTP");
      }
    } catch (error: any) {
      setError(error.response?.data?.message || "Failed to send OTP");
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayoutOriginal
      title="Enter your phone number"
      subtitle="We use your mobile number to identify your account"
      buttonText="Get Started"
      termsText="By tapping Get started, you agree to the Terms & Conditions"
      onSubmit={handleSubmit}
      loading={loading}
    >
      <Box sx={{ display: "flex", gap: 2, alignItems: "flex-start" }}>
        <TextField
          label="Phone Number"
          type="tel"
          placeholder="Enter your phone number"
          value={mobile}
          onChange={(e) => setMobile(e.target.value)}
          required
          error={!!error}
          helperText={error}
          fullWidth
          InputProps={{
            startAdornment: (
              <InputAdornment position="start">
                <img src="/images/🇮🇳 +91.png" alt="India flag" width={49} height={24} />
              </InputAdornment>
            ),
          }}
        />
      </Box>
    </AuthLayoutOriginal>
  );
};

export default LoginPage;
