import React from "react";
import { Dialog, DialogContent, DialogTitle, IconButton, Typography, Button, Box } from "@mui/material";

interface ComprehensionDialogProps {
  open: boolean;
  onClose: () => void;
  comprehension: string | undefined;
}

const ComprehensionDialog: React.FC<ComprehensionDialogProps> = ({ open, onClose, comprehension }) => {
  return (
    <Dialog open={open} onClose={onClose} maxWidth="md" fullWidth PaperProps={{ sx: { borderRadius: "8px" } }}>
      <DialogTitle
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          borderBottom: "1px solid #CECECE",
          pb: 2,
        }}
      >
        <Typography variant="h6">Comprehensive Paragraph</Typography>
        <IconButton onClick={onClose}></IconButton>
      </DialogTitle>
      <DialogContent sx={{ position: "relative" }}>
        <Typography sx={{ fontSize: "16px", lineHeight: "1.6" }}>
          {comprehension || "No comprehensive paragraph available."}
        </Typography>
        <Box sx={{ display: "flex", justifyContent: "flex-end", mt: 3 }}>
          <Button
            onClick={onClose}
            sx={{
              width: 361,
              height: 48,
              borderRadius: "10px",
              bgcolor: "#1C3141",
              color: "#fff",
              textTransform: "none",
              "&:hover": { bgcolor: "#162a36" },
            }}
          >
            Minimize
          </Button>
        </Box>
      </DialogContent>
    </Dialog>
  );
};

export default ComprehensionDialog;
