import React, { useState, useMemo } from "react";
import {
  Box,
  Button,
  IconButton,
  Menu,
  MenuItem,
  Typography,
  Paper,
  Chip,
  TextField,
  InputAdornment,
  Card,
  CardContent,
  Divider,
  useMediaQuery,
  useTheme
} from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import AppLayout from "../../app/AppLayout";
import SearchIcon from "@mui/icons-material/Search";
import FilterListIcon from "@mui/icons-material/FilterList";
import DownloadIcon from "@mui/icons-material/Download";
import MoreVertIcon from "@mui/icons-material/MoreVert";
import PersonAddIcon from "@mui/icons-material/PersonAdd";
import EditIcon from "@mui/icons-material/Edit";
import DeleteIcon from "@mui/icons-material/Delete";
import VisibilityIcon from "@mui/icons-material/Visibility";

const initialRows = [
  {
    id: 1,
    userid: "U001",
    username: "john_doe",
    firstname: "John",
    lastname: "Doe",
    email: "john@example.com",
    rolename: "Admin",
    status: "active",
    createdDate: "2025-12-01",
    createdBy: "System",
    updatedDate: "2025-12-05",
    updatedBy: "System",
  },
  {
    id: 2,
    userid: "U002",
    username: "jane_smith",
    firstname: "Jane",
    lastname: "Smith",
    email: "jane@example.com",
    rolename: "User",
    status: "active",
    createdDate: "2025-12-03",
    createdBy: "Admin",
    updatedDate: "2025-12-06",
    updatedBy: "Admin",
  },
  {
    id: 3,
    userid: "U003",
    username: "bob_wilson",
    firstname: "Bob",
    lastname: "Wilson",
    email: "bob@example.com",
    rolename: "Editor",
    status: "inactive",
    createdDate: "2025-11-28",
    createdBy: "Admin",
    updatedDate: "2025-12-04",
    updatedBy: "System",
  },
];

export default function UsersList() {
  const [rows] = useState(initialRows);
  const [anchorEl, setAnchorEl] = useState(null);
  const [selectedRowId, setSelectedRowId] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const theme = useTheme();
  const isSmallScreen = useMediaQuery(theme.breakpoints.down("md"));

  // Create rows with fullName pre-calculated
  const rowsWithFullName = useMemo(() => 
    rows.map(row => ({
      ...row,
      fullName: `${row.firstname} ${row.lastname}`
    })), [rows]);

  const handleMenuOpen = (event, rowId) => {
    setAnchorEl(event.currentTarget);
    setSelectedRowId(rowId);
  };

  const handleMenuClose = () => {
    setAnchorEl(null);
    setSelectedRowId(null);
  };

  const handleAction = (action) => {
    alert(`${action} user ID: ${selectedRowId}`);
    handleMenuClose();
  };

  // Responsive columns configuration - REMOVED maxWidth constraints
  const columns = useMemo(() => [
    { 
      field: "userid", 
      headerName: "ID", 
      width: 80,
      hide: isSmallScreen,
    },
    { 
      field: "username", 
      headerName: "USERNAME", 
      flex: 1,
      minWidth: 120,
    },
    { 
      field: "fullName", 
      headerName: "FULL NAME", 
      flex: 1,
      minWidth: 150,
      hide: isSmallScreen,
    },
    { 
      field: "email", 
      headerName: "EMAIL", 
      flex: 1.5,
      minWidth: 180,
      hide: isSmallScreen,
    },
    { 
      field: "rolename", 
      headerName: "ROLE", 
      width: 100,
    },
    { 
      field: "status", 
      headerName: "STATUS", 
      width: 100,
    },
    { 
      field: "createdDate", 
      headerName: "CREATED", 
      width: 120,
      hide: isSmallScreen,
    },
    {
      field: "actions",
      headerName: "ACTIONS",
      width: 100,
      sortable: false,
      align: "center",
      headerAlign: "center",
      renderCell: (params) => (
        <IconButton
          size="small"
          onClick={(event) => handleMenuOpen(event, params.row.id)}
        >
          <MoreVertIcon />
        </IconButton>
      ),
    },
  ], [isSmallScreen]);

  // Filter rows based on search term
  const filteredRows = useMemo(() => 
    rowsWithFullName.filter(row => 
      row.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
      row.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
      row.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      row.userid.toLowerCase().includes(searchTerm.toLowerCase())
    ), [rowsWithFullName, searchTerm]);

  return (
    <AppLayout>
      {/* Page Header with Stats */}
      <Box sx={{ mb: 4 }}>
        <Box sx={{ 
          display: "flex", 
          justifyContent: "space-between", 
          alignItems: "center", 
          mb: 3,
          flexDirection: { xs: "column", sm: "row" },
          gap: { xs: 2, sm: 0 }
        }}>
          <Box sx={{ width: { xs: "100%", sm: "auto" } }}>
            <Typography variant="h4" component="h1" sx={{ 
              fontWeight: 700,
              mb: 1,
              fontSize: { xs: "1.5rem", sm: "2rem" }
            }}>
              Users Management
            </Typography>
            <Typography variant="body1" sx={{ 
              color: "text.secondary",
              mb: { xs: 2, sm: 3 }
            }}>
              Manage user accounts, roles, and permissions
            </Typography>
          </Box>
          <Button 
            variant="contained" 
            startIcon={<PersonAddIcon />}
            sx={{ height: 40, width: { xs: "100%", sm: "auto" } }}
          >
            Add New User
          </Button>
        </Box>

        {/* Stats Cards */}
        <Box sx={{ 
          display: "grid", 
          gridTemplateColumns: { 
            xs: "1fr", 
            sm: "repeat(2, 1fr)",
            md: "repeat(4, 1fr)" 
          },
          gap: 2,
          mb: 4
        }}>
          {[
            { label: "Total Users", value: rows.length, color: "primary.main" },
            { label: "Active Users", value: rows.filter(r => r.status === "active").length, color: "success.main" },
            { label: "Inactive", value: rows.filter(r => r.status === "inactive").length, color: "warning.main" },
            { label: "Admins", value: rows.filter(r => r.rolename === "Admin").length, color: "info.main" },
          ].map((stat, index) => (
            <Card key={index} elevation={0}>
              <CardContent sx={{ p: 2, textAlign: "center" }}>
                <Typography variant="h3" sx={{ 
                  fontWeight: 700,
                  mb: 1,
                  color: stat.color,
                  fontSize: { xs: "2rem", sm: "2.5rem" }
                }}>
                  {stat.value}
                </Typography>
                <Typography variant="body2" sx={{ 
                  color: "text.secondary",
                  fontSize: { xs: "0.875rem", sm: "1rem" }
                }}>
                  {stat.label}
                </Typography>
              </CardContent>
            </Card>
          ))}
        </Box>
      </Box>

      {/* Table Section */}
      <Paper 
        elevation={0}
        sx={{ 
          borderRadius: 2,
          border: "1px solid",
          borderColor: "divider",
          overflow: "hidden",
          width: "100%",
        }}
      >
        {/* Table Header with Controls */}
        <Box sx={{ 
          p: 2, 
          display: "flex", 
          justifyContent: "space-between",
          alignItems: "center",
          bgcolor: "background.paper",
          borderBottom: "1px solid",
          borderColor: "divider",
          flexDirection: { xs: "column", md: "row" },
          gap: 2,
          width: "100%",
        }}>
          <TextField
            placeholder="Search users..."
            variant="outlined"
            size="small"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            sx={{ 
              width: { xs: "100%", md: 300 },
            }}
            InputProps={{
              startAdornment: (
                <InputAdornment position="start">
                  <SearchIcon />
                </InputAdornment>
              ),
            }}
          />
          
          <Box sx={{ 
            display: "flex", 
            gap: 1,
            width: { xs: "100%", md: "auto" },
            justifyContent: { xs: "space-between", md: "flex-end" }
          }}>
            <Button
              variant="outlined"
              startIcon={<FilterListIcon />}
              size="small"
              sx={{ flex: { xs: 1, md: "auto" } }}
            >
              Filter
            </Button>
            <Button
              variant="outlined"
              startIcon={<DownloadIcon />}
              size="small"
              sx={{ flex: { xs: 1, md: "auto" } }}
            >
              Export
            </Button>
          </Box>
        </Box>

        {/* DataGrid - CRITICAL FIX HERE */}
        <Box sx={{ 
          height: 500, 
          width: "100%",
          overflow: "auto", // Allow horizontal scroll INSIDE the table container
        }}>
          <div style={{ minWidth: isSmallScreen ? "700px" : "1000px" }}>
            <DataGrid
              rows={filteredRows}
              columns={columns.filter(col => !col.hide)}
              pageSize={5}
              rowsPerPageOptions={[5, 10, 25]}
              checkboxSelection
              disableSelectionOnClick
              sx={{
                border: "none",
                width: "100%",
                minWidth: isSmallScreen ? "700px" : "1000px", // Set minimum width
                "& .MuiDataGrid-cell": { 
                  py: 1.5,
                  borderBottom: "1px solid",
                  borderColor: "divider",
                },
                "& .MuiDataGrid-columnHeaders": { 
                  bgcolor: "grey.50",
                  borderBottom: "2px solid",
                  borderColor: "divider",
                },
                "& .MuiDataGrid-columnHeaderTitle": {
                  fontWeight: 600,
                  fontSize: "0.75rem",
                  textTransform: "uppercase",
                  letterSpacing: "0.5px"
                },
                "& .MuiDataGrid-row:hover": {
                  bgcolor: "action.hover"
                },
                "& .Mui-selected": {
                  bgcolor: "primary.50 !important"
                },
                "& .MuiDataGrid-virtualScroller": {
                  overflowX: "auto",
                },
                "& .MuiDataGrid-main": {
                  width: "100%",
                }
              }}
            />
          </div>
        </Box>
      </Paper>

      {/* Actions Menu */}
      <Menu 
        anchorEl={anchorEl} 
        open={Boolean(anchorEl)} 
        onClose={handleMenuClose}
        transformOrigin={{ horizontal: 'right', vertical: 'top' }}
        anchorOrigin={{ horizontal: 'right', vertical: 'bottom' }}
      >
        <MenuItem onClick={() => handleAction("View")}>
          <VisibilityIcon sx={{ mr: 1, fontSize: 20 }} />
          View Details
        </MenuItem>
        <MenuItem onClick={() => handleAction("Edit")}>
          <EditIcon sx={{ mr: 1, fontSize: 20 }} />
          Edit User
        </MenuItem>
        <Divider />
        <MenuItem onClick={() => handleAction("Delete")} sx={{ color: "error.main" }}>
          <DeleteIcon sx={{ mr: 1, fontSize: 20 }} />
          Delete
        </MenuItem>
      </Menu>
    </AppLayout>
  );
}