import React, { useMemo, useState } from "react";
import { Box, Container, CssBaseline, Typography } from "@mui/material";
import { SAMPLE_ORDERS } from "./data/ordersData.js";
import FilterBar from "./components/FilterBar.jsx";
import KpiWidgets from "./components/KpiWidgets.jsx";
import ChartsSection from "./components/ChartsSection.jsx";
import RecentOrdersTable from "./components/RecentOrdersTable.jsx";

export default function App() {
  const [dateRange, setDateRange] = useState("all");
  const [category, setCategory] = useState("All");
  const [status, setStatus] = useState("All");
  const categories = useMemo(
    () => [...new Set(SAMPLE_ORDERS.map((order) => order.category))].sort(),
    [],
  );
  const filteredOrders = useMemo(() => {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const rangeDays = dateRange === "7d" ? 7 : dateRange === "30d" ? 30 : null;
    return SAMPLE_ORDERS.filter((order) => {
      const orderDate = new Date(`${order.date}T00:00:00`);
      const ageInDays = (today - orderDate) / 86_400_000;
      const matchesRange = rangeDays === null || (ageInDays >= 0 && ageInDays < rangeDays);
      return matchesRange &&
        (category === "All" || order.category === category) &&
        (status === "All" || order.status === status);
    }).sort((a, b) => b.date.localeCompare(a.date));
  }, [dateRange, category, status]);

  const resetFilters = () => {
    setDateRange("all");
    setCategory("All");
    setStatus("All");
  };

  return (
    <>
      <CssBaseline />
      <Box sx={{ minHeight: "100vh", bgcolor: "#f4f7f6", py: { xs: 3, md: 5 } }}>
        <Container maxWidth="lg">
          <Box sx={{ mb: 3 }}>
            <Typography variant="overline" color="text.secondary" letterSpacing={1.3}>
              ORDER MANAGEMENT · ANALYTICS
            </Typography>
            <Typography variant="h4" fontWeight={700} sx={{ letterSpacing: -1 }}>
              Order Management Dashboard
            </Typography>
            <Typography variant="body2" color="text.secondary" sx={{ mt: 0.75 }}>
              Track revenue, sales, order status, and recent customer orders.
            </Typography>
          </Box>

          <FilterBar
            dateRange={dateRange} setDateRange={setDateRange}
            category={category} setCategory={setCategory}
            status={status} setStatus={setStatus}
            categories={categories} onReset={resetFilters}
          />
          <KpiWidgets orders={filteredOrders} />
          <ChartsSection orders={filteredOrders} />
          <RecentOrdersTable orders={filteredOrders} />
        </Container>
      </Box>
    </>
  );
}
