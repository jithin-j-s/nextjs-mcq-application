import React from "react";
import { Dialog, DialogContent, DialogTitle, IconButton, Typography, Button, Box } from "@mui/material";
import { Answer } from "@/types";

interface SubmitConfirmationDialogProps {
  open: boolean;
  onClose: () => void;
  onConfirm: () => void;
  answers: Answer[];
  totalQuestions: number;
  timeRemaining: number;
  formatTime: (seconds: number) => string;
}

const SubmitConfirmationDialog: React.FC<SubmitConfirmationDialogProps> = ({
  open,
  onClose,
  onConfirm,
  answers,
  totalQuestions,
  timeRemaining,
  formatTime,
}) => {
  const answeredCount = answers.filter((a) => a.selected_option_id !== null).length;
  const markedCount = answers.filter((a) => a.marked_for_review).length;

  return (
    <Dialog
      open={open}
      onClose={onClose}
      maxWidth="sm"
      PaperProps={{ sx: { width: 393, height: 373, borderRadius: "16px" } }}
    >
      <DialogTitle sx={{ display: "flex", justifyContent: "space-between", alignItems: "center", p: 3 }}>
        <Typography sx={{ fontWeight: 500, fontSize: 16, color: "#1C3141", lineHeight: "100%" }}>
          Are you sure you want to submit the test?
        </Typography>
        <IconButton onClick={onClose} sx={{ p: 0 }}>
          ×
        </IconButton>
      </DialogTitle>

      <DialogContent sx={{ p: 3, pt: 0 }}>
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2, mb: 4 }}>
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Box
              sx={{
                width: "31px",
                height: "31px",
                bgcolor: "#1C3141",
                borderRadius: "4px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <img src="images/timer.svg" alt="timer" width={12} height={12} />
            </Box>
            <Typography sx={{ fontWeight: 400, fontSize: 16, color: "#1C3141", flex: 1 }}>Remaining time:</Typography>
            <Typography sx={{ fontWeight: 700, fontSize: 16, color: "#1C3141" }}>
              {formatTime(timeRemaining)}
            </Typography>
          </Box>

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
            <Typography sx={{ fontWeight: 400, fontSize: 16, color: "#1C3141", flex: 1 }}>Total questions</Typography>
            <Typography sx={{ fontWeight: 700, fontSize: 16, color: "#1C3141" }}>{totalQuestions}</Typography>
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
              <img src="images/ques-mark.svg" alt="timer" width={12} height={12} />
            </Box>{" "}
            <Typography sx={{ fontWeight: 400, fontSize: 16, color: "#1C3141", flex: 1 }}>
              Questions answered
            </Typography>
            <Typography sx={{ fontWeight: 700, fontSize: 16, color: "#1C3141" }}>{answeredCount}</Typography>
          </Box>

          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Box
              sx={{
                width: "31px",
                height: "31px",
                bgcolor: "#800080",
                borderRadius: "4px",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <img src="images/ques-mark.svg" alt="timer" width={12} height={12} />
            </Box>{" "}
            <Typography sx={{ fontWeight: 400, fontSize: 16, color: "#1C3141", flex: 1 }}>Marked for review</Typography>
            <Typography sx={{ fontWeight: 700, fontSize: 16, color: "#1C3141" }}>{markedCount}</Typography>
          </Box>
        </Box>

        <Button
          onClick={onConfirm}
          fullWidth
          sx={{
            height: 48,
            borderRadius: "8px",
            bgcolor: "#1C3141",
            color: "#fff",

            fontWeight: 500,
            fontSize: 16,
            textTransform: "none",
            "&:hover": { bgcolor: "#162a36" },
          }}
        >
          Submit Test
        </Button>
      </DialogContent>
    </Dialog>
  );
};

export default SubmitConfirmationDialog;
