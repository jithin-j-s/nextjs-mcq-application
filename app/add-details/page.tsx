"use client";

import React, { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { useDispatch } from "react-redux";
import AuthLayout from "@/components/layout/AuthLayout";
import { TextField, Box, Button, Typography } from "@mui/material";
import { authAPI } from "@/lib/api/auth";
import { setAuth } from "@/lib/store/authSlice";

const AddDetailsPage = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    qualification: "",
  });
  const [profileImage, setProfileImage] = useState<File | null>(null);
  const [loading, setLoading] = useState(false);
  const [errors, setErrors] = useState<any>({});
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

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev: any) => ({ ...prev, [name]: "" }));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setProfileImage(e.target.files[0]);
      if (errors.profile_image) {
        setErrors((prev: any) => ({ ...prev, profile_image: "" }));
      }
    }
  };

  const validateForm = () => {
    const newErrors: any = {};

    if (!formData.name.trim()) newErrors.name = "Name is required";
    if (!formData.email.trim()) newErrors.email = "Email is required";
    if (!formData.qualification.trim()) newErrors.qualification = "Qualification is required";
    if (!profileImage) newErrors.profile_image = "Profile image is required";

    if (formData.email && !/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = "Please enter a valid email";
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);
    try {
      const response = await authAPI.createProfile({
        mobile,
        name: formData.name,
        email: formData.email,
        qualification: formData.qualification,
        profile_image: profileImage!,
      });

      if (response.success) {
        dispatch(
          setAuth({
            user: response.user,
            token: response.access_token,
            refreshToken: response.refresh_token,
          })
        );
        localStorage.removeItem("mobile");
        router.push("/rules");
      } else {
        setErrors({ general: response.message || "Failed to create profile" });
      }
    } catch (error: any) {
      setErrors({ general: error.response?.data?.message || "Failed to create profile" });
    } finally {
      setLoading(false);
    }
  };

  return (
    <AuthLayout
      title="Add Your Details"
      subtitle=""
      buttonText="Complete Profile"
      onSubmit={handleSubmit}
      loading={loading}
    >
      <Box sx={{ display: "flex", flexDirection: "column", gap: 1 }}>
        {/* Profile Image Upload */}
        <Box>
          <Typography variant="body2" sx={{ mb: 0.5, fontWeight: 500, fontSize: "12px" }}>
            Profile Image *
          </Typography>
          <Box sx={{ display: "flex", justifyContent: "center", mb: 0.5, position: "relative" }}>
            <Button
              variant="outlined"
              component="label"
              sx={{
                width: "80px",
                height: "70px",
                borderRadius: "8px",
                border: "0.95px dashed #1C3141",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                backgroundColor: profileImage ? "transparent" : "#f9f9f9",
                textTransform: "none",
                padding: 0,
                "&:hover": {
                  backgroundColor: profileImage ? "transparent" : "#f0f0f0",
                },
              }}
            >
              {profileImage ? (
                <Box
                  component="img"
                  src={URL.createObjectURL(profileImage)}
                  alt="Profile"
                  sx={{
                    width: "100%",
                    height: "100%",
                    borderRadius: "8px",
                    objectFit: "cover",
                  }}
                />
              ) : (
                <Typography variant="caption" sx={{ color: "#1C3141", textAlign: "center", fontSize: "10px" }}>
                  Add Profile Picture
                </Typography>
              )}
              <input type="file" accept="image/*" onChange={handleFileChange} hidden />
            </Button>
            {profileImage && (
              <Button
                onClick={() => setProfileImage(null)}
                sx={{
                  position: "absolute",
                  top: -5,
                  right: "calc(50% - 45px)",
                  minWidth: "16px",
                  width: "16px",
                  height: "16px",
                  borderRadius: "50%",
                  bgcolor: "#ff4444",
                  color: "white",
                  fontSize: "10px",
                  p: 0,
                  "&:hover": { bgcolor: "#cc0000" }
                }}
              >
                ×
              </Button>
            )}
          </Box>
          {errors.profile_image && (
            <Typography variant="caption" color="error" sx={{ display: "block", textAlign: "center", fontSize: "10px" }}>
              {errors.profile_image}
            </Typography>
          )}
        </Box>

        {/* Form fields for Name, Email, and Qualification */}
        <TextField
          label="Name"
          name="name"
          placeholder="Enter your Full Name"
          value={formData.name}
          onChange={handleInputChange}
          required
          error={!!errors.name}
          helperText={errors.name}
          fullWidth
        />

        <TextField
          label="Email"
          name="email"
          type="email"
          placeholder="Enter your Email Address"
          value={formData.email}
          onChange={handleInputChange}
          required
          error={!!errors.email}
          helperText={errors.email}
          fullWidth
        />

        <TextField
          label="Your Qualification"
          name="qualification"
          placeholder="Enter your Qualification"
          value={formData.qualification}
          onChange={handleInputChange}
          required
          error={!!errors.qualification}
          helperText={errors.qualification}
          fullWidth
        />

        {/* Display general error message */}
        {errors.general && (
          <Typography variant="body2" color="error" sx={{ fontSize: "12px" }}>
            {errors.general}
          </Typography>
        )}
      </Box>
    </AuthLayout>
  );
};

export default AddDetailsPage;
