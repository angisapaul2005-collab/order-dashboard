import React from "react";
import { Box, Grid, Paper, Typography } from "@mui/material";
import CurrencyRupeeIcon from "@mui/icons-material/CurrencyRupee";
import TrendingUpIcon from "@mui/icons-material/TrendingUp";
import ShoppingBagIcon from "@mui/icons-material/ShoppingBag";
import PeopleIcon from "@mui/icons-material/People";

const inr = new Intl.NumberFormat("en-IN", { maximumFractionDigits: 0 });

export default function KpiWidgets({ orders }) {
  const validOrders = orders.filter((order) => order.status !== "Cancelled");
  const cards = [
    { label: "Revenue", value: `₹${inr.format(validOrders.reduce((sum, order) => sum + order.amount, 0))}`, icon: <CurrencyRupeeIcon />, color: "#287c68", bg: "#e8f4ef" },
    { label: "Sales", value: `${inr.format(validOrders.reduce((sum, order) => sum + order.units, 0))} units`, icon: <TrendingUpIcon />, color: "#527bc4", bg: "#edf2fb" },
    { label: "Orders", value: inr.format(orders.length), icon: <ShoppingBagIcon />, color: "#bd8132", bg: "#fbf2e5" },
    { label: "Customers", value: inr.format(new Set(orders.map((order) => order.customer)).size), icon: <PeopleIcon />, color: "#8366a8", bg: "#f2edf8" },
  ];

  return (
    <Grid container spacing={2} sx={{ mb: 2.5 }}>
      {cards.map((card) => (
        <Grid item xs={12} sm={6} md={3} key={card.label}>
          <Paper sx={{ p: 2.25, height: "100%", borderRadius: 3 }} elevation={1}>
            <Box display="flex" alignItems="center" justifyContent="space-between">
              <Typography variant="body2" color="text.secondary" fontWeight={600}>{card.label}</Typography>
              <Box sx={{ color: card.color, bgcolor: card.bg, p: 1, borderRadius: 2, display: "flex" }}>{card.icon}</Box>
            </Box>
            <Typography variant="h5" fontWeight={700} sx={{ mt: 1.5 }}>{card.value}</Typography>
          </Paper>
        </Grid>
      ))}
    </Grid>
  );
}
