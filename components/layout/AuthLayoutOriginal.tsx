"use client";

import React from "react";
import { Box, Typography, Button, CircularProgress } from "@mui/material";

interface AuthLayoutProps {
  title: string;
  subtitle: string;
  children: React.ReactNode;
  buttonText?: string;
  onSubmit: (e: React.FormEvent) => void;
  loading?: boolean;
  termsText?: string;
  extraContent?: React.ReactNode;
}

const AuthLayoutOriginal: React.FC<AuthLayoutProps> = ({
  title,
  subtitle,
  children,
  buttonText = "Get Started",
  onSubmit,
  loading = false,
  termsText = "",
  extraContent,
}) => {
  return (
    <Box
      sx={{
        minHeight: "100vh",
        backgroundImage: "url('/images/login-bg.png')",
        backgroundSize: "cover",
        backgroundPosition: "center",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        px: { xs: 2, sm: 4 },
      }}
    >
      <Box
        sx={{
          width: { xs: "100%", sm: "866px" },
          height: { xs: "auto", sm: "501px" },
          borderRadius: "16px",
          background: "linear-gradient(135deg, #1C3141 0%, #487EA7 100%)",
          overflow: "hidden",
          boxShadow: 3,
        }}
      >
        <Box sx={{ display: "flex", height: "100%", position: "relative", flexDirection: { xs: "column", sm: "row" } }}>
          {/* Left Side */}
          <Box sx={{ width: { xs: "100%", sm: "472px" }, height: { xs: "50%", sm: "100%" }, position: "relative" }}>
            {/* Top Static Image */}
            <Box
              component="img"
              src="/images/login-left-top.png"
              alt="Top Illustration"
              sx={{
                position: "absolute",
                width: { xs: "200px", sm: "265px" },
                height: { xs: "60px", sm: "83px" },
                top: { xs: "20px", sm: "38px" },
                left: { xs: "50%", sm: "98px" },
                transform: { xs: "translateX(-50%)", sm: "none" },
              }}
            />

            {/* Bottom Static Image */}
            <Box
              component="img"
              src="/images/login-left-bottom.png"
              alt="Bottom Illustration"
              sx={{
                position: "absolute",
                width: { xs: "250px", sm: "336px" },
                height: { xs: "150px", sm: "260px" },
                top: { xs: "100px", sm: "214px" },
                left: { xs: "50%", sm: "63px" },
                transform: { xs: "translateX(-50%)", sm: "none" },
              }}
            />
          </Box>

          {/* Right Side */}
          <Box
            sx={{
              position: { xs: "relative", sm: "absolute" },
              width: { xs: "100%", sm: "394px" },
              height: { xs: "50vh", sm: "481px" },
              top: { xs: 0, sm: "10px" },
              left: { xs: 0, sm: "462px" },
              borderRadius: "6px",
              bgcolor: "white",
              boxShadow: 2,
              p: 3,
            }}
          >
            <Box sx={{ display: "flex", flexDirection: "column", height: "100%" }}>
              <Box sx={{ textAlign: "left", mb: 4 }}>
                <Typography
                  variant="h4"
                  color="primary"
                  sx={{ fontWeight: 600, mb: 1, fontSize: "24px", lineHeight: "32px" }}
                >
                  {title}
                </Typography>
                <Typography
                  variant="body1"
                  color="primary"
                  sx={{ fontWeight: 400, fontSize: "16px", lineHeight: "24px" }}
                >
                  {subtitle}
                </Typography>
              </Box>

              <Box component="form" onSubmit={onSubmit} sx={{ display: "flex", flexDirection: "column", flex: 1 }}>
                {children}

                <Box sx={{ textAlign: "left", mt: 1 }}>
                  <Typography
                    variant="body2"
                    color="primary"
                    sx={{ fontWeight: 400, fontSize: "11.74px", lineHeight: "16px" }}
                  >
                    {termsText}
                  </Typography>
                  {extraContent}
                </Box>

                <Box sx={{ mt: "auto", pt: 1 }}>
                  <Button
                    type="submit"
                    variant="contained"
                    color="primary"
                    disabled={loading}
                    sx={{
                      borderRadius: "10px",
                      height: "45px",
                      textTransform: "none",
                      width: "100%",
                    }}
                  >
                    {loading ? <CircularProgress size={24} color="inherit" /> : buttonText}
                  </Button>
                </Box>
              </Box>
            </Box>
          </Box>
        </Box>
      </Box>
    </Box>
  );
};

export default AuthLayoutOriginal;