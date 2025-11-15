"use client";

import React from "react";
import { useSelector, useDispatch } from "react-redux";
import { RootState } from "@/lib/store";
import { clearAuth } from "@/lib/store/authSlice";
import { authAPI } from "@/lib/api/auth";
import { useRouter } from "next/navigation";
import { Box, Button } from "@mui/material";

interface ExamLayoutProps {
  children: React.ReactNode;
}

const ExamLayout: React.FC<ExamLayoutProps> = ({ children }) => {
  const dispatch = useDispatch();
  const router = useRouter();
  const { user } = useSelector((state: RootState) => state.auth);

  const handleLogout = async () => {
    try {
      await authAPI.logout();
      dispatch(clearAuth());
      router.push("/login");
    } catch (error) {
      console.error("Logout error:", error);
      dispatch(clearAuth());
      router.push("/login");
    }
  };

  return (
    <div className="min-h-screen" style={{ backgroundColor: "#F4FCFF" }}>
      {/* Header */}
      <header
        className="bg-white border-b"
        style={{
          height: "90px",
          borderBottomWidth: "1.43px",
          opacity: 1,
        }}
      >
        <div className="w-full h-full flex items-center justify-center relative">
          <img
            src="/images/header-img.png"
            alt="Header Logo"
            className="absolute left-1/2 -translate-x-1/2"
            style={{
              height: "60px",
              objectFit: "contain",
            }}
          />

          {/* Logout Button */}
          <Button
            onClick={handleLogout}
            sx={{
              position: "absolute",
              width: "101px",
              height: "45px",
              top: "29px",
              right: { xs: "16px", sm: "32px", md: "48px" },
              borderRadius: "6px",
              padding: "7px 16px",
              bgcolor: "#0E6B82",
              color: "white",
              textTransform: "none",
              "&:hover": {
                bgcolor: "#0d5c70",
              },
            }}
          >
            Logout
          </Button>
        </div>
      </header>

      {/* Main Content */}
      <Box >{children}</Box>
    </div>
  );
};

export default ExamLayout;
