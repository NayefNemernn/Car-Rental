import { Box, Typography, useTheme, IconButton } from "@mui/material";
import { DataGrid } from "@mui/x-data-grid";
import { tokens } from "../../theme";
import Header from "../../components/Header";
import VisibilityOutlinedIcon from "@mui/icons-material/VisibilityOutlined";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import DeleteOutlineOutlinedIcon from "@mui/icons-material/DeleteOutlineOutlined";

const mockCars = [
  { id: 1, name: "Mercedes S-Class", year: 2025, status: "available", price: 150 },
  { id: 2, name: "GMC Yukon", year: 2024, status: "available", price: 130 },
  { id: 3, name: "Toyota Prado", year: 2023, status: "booked", price: 100 },
];

const Cars = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  const columns = [
    { field: "id", headerName: "ID", width: 70 },
    { field: "name", headerName: "Make / Model", flex: 1 },
    { field: "year", headerName: "Year", width: 100 },
    {
      field: "status",
      headerName: "Status",
      width: 130,
      renderCell: ({ value }) => (
        <Typography
          sx={{
            px: 1.5,
            py: 0.5,
            borderRadius: "6px",
            fontSize: "12px",
            backgroundColor:
              value === "available"
                ? colors.greenAccent[600]
                : colors.redAccent[600],
            color: colors.grey[100],
            width: "fit-content",
          }}
        >
          {value}
        </Typography>
      ),
    },
    {
      field: "price",
      headerName: "Daily Rate",
      width: 120,
      valueFormatter: ({ value }) => `$${value}`,
    },
    {
      field: "actions",
      headerName: "Actions",
      width: 120,
      renderCell: () => (
        <Box>
          <IconButton>
            <VisibilityOutlinedIcon />
          </IconButton>
          <IconButton>
            <EditOutlinedIcon />
          </IconButton>
          <IconButton color="error">
            <DeleteOutlineOutlinedIcon />
          </IconButton>
        </Box>
      ),
    },
  ];

  return (
    <Box m="20px">
      <Header title="CARS" subtitle="Manage vehicles" />

      <Box
        mt="20px"
        height="75vh"
        sx={{
          "& .MuiDataGrid-root": { border: "none" },
          "& .MuiDataGrid-cell": { borderBottom: "none" },
          "& .MuiDataGrid-columnHeaders": {
            backgroundColor: colors.blueAccent[700],
            borderBottom: "none",
          },
          "& .MuiDataGrid-virtualScroller": {
            backgroundColor: colors.primary[400],
          },
          "& .MuiDataGrid-footerContainer": {
            backgroundColor: colors.blueAccent[700],
            borderTop: "none",
          },
        }}
      >
        <DataGrid rows={mockCars} columns={columns} />
      </Box>
    </Box>
  );
};

export default Cars;
