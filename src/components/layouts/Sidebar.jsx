import React from "react";
import Drawer from "@mui/material/Drawer";
import Divider from "@mui/material/Divider";
import Toolbar from "@mui/material/Toolbar";
import Typography from "@mui/material/Typography"; // Added import
import List from "@mui/material/List";
import ListItem from "@mui/material/ListItem";
import ListItemButton from "@mui/material/ListItemButton";
import ListItemIcon from "@mui/material/ListItemIcon";
import ListItemText from "@mui/material/ListItemText";
import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleIcon from "@mui/icons-material/People";
import SettingsIcon from "@mui/icons-material/Settings";
import AnalyticsIcon from "@mui/icons-material/Analytics";
import InventoryIcon from "@mui/icons-material/Inventory";
import Box from "@mui/material/Box";

export default function Sidebar({ drawerWidth }) {
  const menuItems = [
    { text: "Dashboard", icon: <DashboardIcon />, active: true },
    { text: "Users", icon: <PeopleIcon /> },
    { text: "Analytics", icon: <AnalyticsIcon /> },
    { text: "Inventory", icon: <InventoryIcon /> },
  ];

  const secondaryItems = [
    { text: "Settings", icon: <SettingsIcon /> },
  ];

  return (
    <Drawer
      variant="permanent"
      anchor="left"
      sx={{
        width: drawerWidth,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          width: drawerWidth,
          boxSizing: "border-box",
          borderRight: "1px solid",
          borderColor: "divider",
          backgroundColor: "#f8fafc",
        },
      }}
    >
      {/* Logo/Brand Area */}
      <Toolbar sx={{ 
        display: "flex", 
        alignItems: "center", 
        justifyContent: "center",
        minHeight: "64px !important"
      }}>
        <Box sx={{ 
          display: "flex", 
          alignItems: "center", 
          gap: 1.5,
          px: 2
        }}>
          <Box sx={{ 
            width: 32, 
            height: 32, 
            bgcolor: "primary.main", 
            borderRadius: 1,
            display: "flex",
            alignItems: "center",
            justifyContent: "center"
          }}>
            <DashboardIcon sx={{ color: "white", fontSize: 20 }} />
          </Box>
          <Typography variant="h6" sx={{ 
            fontWeight: 600,
            background: "linear-gradient(45deg, #1976d2, #2196f3)",
            WebkitBackgroundClip: "text",
            WebkitTextFillColor: "transparent"
          }}>
            AdminHub
          </Typography>
        </Box>
      </Toolbar>
      <Divider />

      {/* Main Navigation */}
      <List sx={{ px: 2, py: 2 }}>
        {menuItems.map(({ text, icon, active }) => (
          <ListItem key={text} disablePadding sx={{ mb: 0.5 }}>
            <ListItemButton
              sx={{
                borderRadius: 2,
                py: 1.25,
                backgroundColor: active ? "primary.main" : "transparent",
                color: active ? "white" : "text.primary",
                "&:hover": {
                  backgroundColor: active ? "primary.dark" : "action.hover",
                },
              }}
            >
              <ListItemIcon sx={{ 
                color: active ? "white" : "action.active",
                minWidth: 40 
              }}>
                {icon}
              </ListItemIcon>
              <ListItemText 
                primary={text} 
                primaryTypographyProps={{
                  fontWeight: active ? 600 : 400,
                  fontSize: "0.875rem"
                }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>

      <Divider sx={{ my: 2 }} />

      {/* Secondary Navigation */}
      <List sx={{ px: 2 }}>
        {secondaryItems.map(({ text, icon }) => (
          <ListItem key={text} disablePadding sx={{ mb: 0.5 }}>
            <ListItemButton
              sx={{
                borderRadius: 2,
                py: 1.25,
              }}
            >
              <ListItemIcon sx={{ minWidth: 40 }}>{icon}</ListItemIcon>
              <ListItemText 
                primary={text} 
                primaryTypographyProps={{
                  fontSize: "0.875rem"
                }}
              />
            </ListItemButton>
          </ListItem>
        ))}
      </List>
    </Drawer>
  );
}