import React from "react";
import Box from "@mui/material/Box";
import Topbar from "../components/layouts/Topbar";
import Sidebar from "../components/layouts/Sidebar";
import { createTheme, ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";

const drawerWidth = 260;

// Create a custom theme
const theme = createTheme({
  palette: {
    primary: {
      main: "#1976d2",
      light: "#42a5f5",
      dark: "#1565c0",
    },
    background: {
      default: "#f5f7fa",
      paper: "#ffffff",
    },
  },
  shape: {
    borderRadius: 8,
  },
  typography: {
    fontFamily: '"Inter", "Roboto", "Helvetica", "Arial", sans-serif',
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 500,
        },
      },
    },
    MuiPaper: {
      styleOverrides: {
        root: {
          backgroundImage: 'none',
        },
      },
    },
  },
});

export default function AppLayout({ children }) {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <Box sx={{ 
        display: "flex", 
        minHeight: "100vh",
        bgcolor: "background.default",
        overflowX: "hidden", // Prevent horizontal scroll
      }}>
        {/* Sidebar */}
        <Sidebar drawerWidth={drawerWidth} />

        {/* Main Content Area */}
        <Box sx={{ 
          flex: 1,
          display: "flex",
          flexDirection: "column",
          minWidth: 0, // Crucial: Allows content to shrink below its minimum size
        }}>
          {/* Topbar */}
          <Topbar drawerWidth={drawerWidth} />

          {/* Main Content */}
          <Box 
            component="main"
            sx={{
              flex: 1,
              p: { xs: 2, sm: 3 },
              mt: "64px",
              overflow: "auto",
              minHeight: "calc(100vh - 64px)",
              width: "100%",
              maxWidth: "100%",
              boxSizing: "border-box",
            }}
          >
            {/* Content Container */}
            <Box
              sx={{
                width: "100%",
                maxWidth: "100%",
                mx: "auto",
                display: "flex",
                flexDirection: "column",
                gap: 3,
                overflow: "hidden",
              }}
            >
              {children}
            </Box>
          </Box>
        </Box>
      </Box>
    </ThemeProvider>
  );
}