import { Box, Button, IconButton, Typography, useTheme } from "@mui/material";
import { tokens } from "../../theme";
import { mockCarBooking } from "../../data/mockData";
import DownloadOutlinedIcon from "@mui/icons-material/DownloadOutlined";
import PeopleOutlinedIcon from "@mui/icons-material/PeopleOutlined";
import PointOfSaleIcon from "@mui/icons-material/PointOfSale";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import DirectionsCarOutlinedIcon from "@mui/icons-material/DirectionsCarOutlined";
import Header from "../../components/Header";
import LineChart from "../../components/LineChart";
import GeographyChart from "../../components/GeographyChart";
import BarChart from "../../components/BarChart";
import StatBox from "../../components/StatBox";
import ProgressCircle from "../../components/ProgressCircle";

const Dashboard = () => {
  const theme = useTheme();
  const colors = tokens(theme.palette.mode);

  const handleDownloadBookings = () => {
  const csvContent = [
    ["Month", "Total Bookings", "Completed", "Cancelled"],
    ["Jan", 120, 95, 25],
    ["Feb", 150, 120, 30],
    ["Mar", 180, 145, 35],
    ["Apr", 210, 175, 35],
    ["May", 260, 215, 45],
    ["Jun", 300, 255, 45],
  ]
    .map(row => row.join(","))
    .join("\n");

  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");
  link.href = url;
  link.download = "bookings_overview.csv";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
};

  return (
    <Box m="20px">
      {/* HEADER */}
      <Box display="flex" justifyContent="space-between" alignItems="center">
        <Header title="DASHBOARD" subtitle="Welcome to your dashboard" />

        <Box>
          <Button
            sx={{
              color: colors.grey[100],
              fontSize: "14px",
              fontWeight: "bold",
              padding: "10px 20px",
              "&:hover": {
              backgroundColor: colors.blueAccent[700],
              }
            }}
          >
            <DownloadOutlinedIcon sx={{ mr: "10px" }} />
            Download Reports
          </Button>
        </Box>
      </Box>

      {/* GRID & CHARTS */}
      <Box
        display="grid"
        gridTemplateColumns="repeat(12, 1fr)"
        gridAutoRows="140px"
        gap="20px"
      >
        {/* ROW 1 */}
        <Box
          gridColumn="span 3"
          backgroundColor={colors.primary[400]}
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          <StatBox
            title="1,245"
            subtitle={
              <Box>
                <Typography fontSize="14px" color={colors.grey[300]}>
                  Total Users
                </Typography>
                <Typography fontSize="12px" color={colors.greenAccent[400]}>
                  1,102 active
                </Typography>
              </Box>
            }
            progress="0.88"
            increase="+8%"
            icon={
              <PeopleOutlinedIcon
                sx={{ color: colors.greenAccent[600], fontSize: "30px" }}
              />
            }
          />
        </Box>
        <Box
          gridColumn="span 3"
          backgroundColor={colors.primary[400]}
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          <StatBox
            title="40"
            subtitle={
              <Box>
                <Typography fontSize="14px" color={colors.grey[300]}>
                  Total Bookings
                </Typography>
                <Typography fontSize="12px" color={colors.greenAccent[400]}>
                  25 pending
                </Typography>
              </Box>
            }
            icon={
              <CalendarTodayOutlinedIcon
                sx={{ color: colors.greenAccent[600], fontSize: "26px" }}
              />
            }
          />
        </Box>
        <Box
          gridColumn="span 3"
          backgroundColor={colors.primary[400]}
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          <StatBox
            title="$3300"
            subtitle={
              <Box>
                <Typography fontSize="14px" color={colors.grey[300]}>
                  Total Revenue
                </Typography>
                <Typography fontSize="12px" color={colors.greenAccent[400]}>
                  $3300 refunds
                </Typography>
              </Box>
            }
            icon={
              <PointOfSaleIcon
                sx={{ color: colors.greenAccent[600], fontSize: "26px" }}
              />
            }
          />

        </Box>
        <Box
          gridColumn="span 3"
          backgroundColor={colors.primary[400]}
          display="flex"
          alignItems="center"
          justifyContent="center"
        >
          <StatBox
            title="11"
            subtitle={
              <Box>
                <Typography fontSize="14px" color={colors.grey[300]}>
                  Total Cars
                </Typography>
                <Typography fontSize="12px" color={colors.greenAccent[400]}>
                  11 available
                </Typography>
              </Box>
            }
            icon={
              <DirectionsCarOutlinedIcon
                sx={{ color: colors.greenAccent[600], fontSize: "26px" }}
              />
            }
          />

        </Box>

        {/* ROW 2 */}
        <Box
          gridColumn="span 8"
          gridRow="span 2"
          backgroundColor={colors.primary[400]}
        >
          <Box
            mt="25px"
            p="0 30px"
            display="flex "
            justifyContent="space-between"
            alignItems="center"
          >
            <Box>
              <Typography
                variant="h5"
                fontWeight="600"
                color={colors.grey[100]}
              >
                Bookings Overview
              </Typography>
              <Typography
                variant="h3"
                fontWeight="bold"
                color={colors.greenAccent[500]}
              >
                1,245 Bookings
              </Typography>
            </Box>
            <Box>
              <IconButton onClick={handleDownloadBookings}>
                <DownloadOutlinedIcon
                  sx={{ fontSize: "26px", color: colors.greenAccent[500] }}
                />
              </IconButton>
            </Box>
          </Box>
          <Box height="250px" m="-20px 0 0 0">
            <LineChart isDashboard={true} />
          </Box>
        </Box>
        <Box
          gridColumn="span 4"
          gridRow="span 4"
          backgroundColor={colors.primary[400]}
          overflow="auto"
        >
          <Box
            display="flex"
            justifyContent="space-between"
            alignItems="center"
            borderBottom={`4px solid ${colors.primary[500]}`}
            colors={colors.grey[100]}
            p="15px"
          >
            <Typography color={colors.grey[100]} variant="h5" fontWeight="600">
              Recent Booking
            </Typography>
          </Box>
          {mockCarBooking.map((booking, i) => (
            <Box
              key={`${booking.txId}-${i}`}
              display="flex"
              justifyContent="space-between"
              alignItems="center"
              borderBottom={`1px solid ${colors.primary[500]}`}
              p="15px"
            >
              {/* LEFT: ID + User + Car */}
              <Box>
                <Typography
                  color={colors.greenAccent[500]}
                  variant="h6"
                  fontWeight="600"
                >
                  {booking.txId}
                </Typography>

                <Typography color={colors.grey[100]} fontSize="13px">
                  {booking.user}
                </Typography>

                {/* 👇 THIS IS THE CAR NAME */}
                <Typography color={colors.grey[400]} fontSize="12px">
                  {booking.car}
                </Typography>
              </Box>

              {/* DATE */}
              <Typography color={colors.grey[300]} fontSize="13px">
                {booking.date}
              </Typography>

              {/* COST */}
              <Box
                backgroundColor={colors.greenAccent[600]}
                px="10px"
                py="4px"
                borderRadius="4px"
                minWidth="70px"
                textAlign="center"
              >
                ${booking.cost}
              </Box>

              {/* STATUS BADGE */}
              <Box
                px="8px"
                py="4px"
                borderRadius="4px"
                fontSize="12px"
                textTransform="capitalize"
                color={colors.grey[100]}
                backgroundColor={
                  booking.status === "confirmed"
                    ? colors.greenAccent[600]
                    : booking.status === "pending"
                    ? colors.blueAccent[600]
                    : colors.redAccent[600]
                }
              >
                {booking.status}
              </Box>
            </Box>
          ))}

        </Box>

        
      </Box>
    </Box>
  );
};

export default Dashboard;
