import React from "react";
import AppBar from "@mui/material/AppBar";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import Badge from "@mui/material/Badge";
import Avatar from "@mui/material/Avatar";
import Box from "@mui/material/Box";
import InputBase from "@mui/material/InputBase";
import SearchIcon from "@mui/icons-material/Search";
import NotificationsIcon from "@mui/icons-material/Notifications";
import HelpOutlineIcon from "@mui/icons-material/HelpOutline";

export default function Topbar({ drawerWidth }) {
  return (
    <AppBar
      position="fixed"
      elevation={1}
      sx={{
        zIndex: (theme) => theme.zIndex.drawer + 1,
        ml: `${drawerWidth}px`,
        width: `calc(100% - ${drawerWidth}px)`,
        backgroundColor: "white",
        color: "text.primary",
        borderBottom: "1px solid",
        borderColor: "divider",
      }}
    >
      <Toolbar sx={{ 
        display: "flex", 
        justifyContent: "space-between",
        minHeight: "64px !important"
      }}>
        {/* Left side - Page title */}
        <Box>
          <Typography variant="h6" noWrap component="div" sx={{ 
            fontWeight: 600,
            color: "text.primary"
          }}>
            Dashboard
          </Typography>
          <Typography variant="caption" sx={{ 
            color: "text.secondary",
            display: { xs: "none", sm: "block" }
          }}>
            Welcome back, Admin
          </Typography>
        </Box>

        {/* Right side - Search, Notifications, Profile */}
        <Box sx={{ 
          display: "flex", 
          alignItems: "center", 
          gap: 2 
        }}>
          {/* Search */}
          <Box sx={{ 
            display: { xs: "none", md: "flex" },
            position: "relative",
            backgroundColor: "grey.50",
            borderRadius: 2,
            px: 2,
            py: 0.5
          }}>
            <SearchIcon sx={{ 
              color: "action.active", 
              mr: 1, 
              my: "auto" 
            }} />
            <InputBase
              placeholder="Search..."
              sx={{
                "& .MuiInputBase-input": {
                  padding: 0.5,
                  width: "200px",
                },
              }}
            />
          </Box>

          {/* Notifications */}
          <IconButton>
            <Badge badgeContent={3} color="error">
              <NotificationsIcon />
            </Badge>
          </IconButton>

          {/* Help */}
          <IconButton>
            <HelpOutlineIcon />
          </IconButton>

          {/* Profile */}
          <Box sx={{ 
            display: "flex", 
            alignItems: "center", 
            gap: 1,
            ml: 1
          }}>
            <Avatar 
              sx={{ 
                width: 36, 
                height: 36,
                bgcolor: "primary.main"
              }}
            >
              A
            </Avatar>
            <Box sx={{ display: { xs: "none", md: "block" } }}>
              <Typography variant="body2" sx={{ fontWeight: 500 }}>
                Admin User
              </Typography>
              <Typography variant="caption" sx={{ color: "text.secondary" }}>
                Administrator
              </Typography>
            </Box>
          </Box>
        </Box>
      </Toolbar>
    </AppBar>
  );
}