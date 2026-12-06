import React from "react";
import { Grid, Paper, Typography, Box } from "@mui/material";
import {
  CartesianGrid, Cell, Legend, Line, LineChart, Pie, PieChart, ResponsiveContainer,
  Tooltip, XAxis, YAxis,
} from "recharts";

const STATUS_COLORS = {
  Completed: "#2e7d32",
  Processing: "#0288d1",
  Pending: "#ed8b00",
  Cancelled: "#d32f2f",
};
const money = (value) => `₹${Number(value).toLocaleString("en-IN")}`;

export default function ChartsSection({ orders }) {
  const trendMap = new Map();
  orders.forEach((order) => {
    const point = trendMap.get(order.date) || { date: order.date, revenue: 0, sales: 0 };
    if (order.status !== "Cancelled") {
      point.revenue += order.amount;
      point.sales += order.units;
    }
    trendMap.set(order.date, point);
  });
  const trendData = [...trendMap.values()].sort((a, b) => a.date.localeCompare(b.date));
  const statusData = Object.entries(STATUS_COLORS).map(([name, color]) => ({
    name,
    color,
    value: orders.filter((order) => order.status === name).length,
  })).filter((item) => item.value > 0);

  return (
    <Grid container spacing={2} sx={{ mb: 2.5 }}>
      <Grid item xs={12} md={7}>
        <Paper sx={{ p: 2.5, borderRadius: 3, height: 370 }} elevation={1}>
          <Typography variant="h6" fontWeight={700}>Revenue / Sales Trend</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>Revenue in rupees and units sold by date</Typography>
          {trendData.length ? <Box sx={{ width: "100%", height: 285 }}>
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={trendData} margin={{ top: 8, right: 8, left: 8, bottom: 4 }}>
                <CartesianGrid stroke="#edf0ef" strokeDasharray="3 3" />
                <XAxis dataKey="date" tickFormatter={(date) => new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short" })} tick={{ fontSize: 11 }} />
                <YAxis yAxisId="revenue" tickFormatter={(value) => `₹${(value / 1000).toFixed(0)}k`} tick={{ fontSize: 10 }} />
                <YAxis yAxisId="sales" orientation="right" allowDecimals={false} tick={{ fontSize: 10 }} />
                <Tooltip labelFormatter={(date) => new Date(`${date}T00:00:00`).toLocaleDateString("en-IN", { dateStyle: "medium" })} formatter={(value, name) => [name === "Revenue" ? money(value) : `${value} units`, name]} />
                <Legend />
                <Line yAxisId="revenue" type="monotone" dataKey="revenue" name="Revenue" stroke="#287c68" strokeWidth={2.5} dot={{ r: 3 }} activeDot={{ r: 5 }} />
                <Line yAxisId="sales" type="monotone" dataKey="sales" name="Sales (units)" stroke="#527bc4" strokeWidth={2.5} dot={{ r: 3 }} activeDot={{ r: 5 }} />
              </LineChart>
            </ResponsiveContainer>
          </Box> : <Typography color="text.secondary" sx={{ textAlign: "center", mt: 10 }}>No orders match the selected filters.</Typography>}
        </Paper>
      </Grid>
      <Grid item xs={12} md={5}>
        <Paper sx={{ p: 2.5, borderRadius: 3, height: 370 }} elevation={1}>
          <Typography variant="h6" fontWeight={700}>Order Status</Typography>
          <Typography variant="body2" color="text.secondary" sx={{ mb: 2 }}>Share of orders by current state</Typography>
          {statusData.length ? <Box sx={{ width: "100%", height: 285 }}>
            <ResponsiveContainer width="100%" height="100%">
              <PieChart>
                <Pie data={statusData} dataKey="value" nameKey="name" cx="50%" cy="48%" outerRadius={88} label={({ name, value }) => `${name} (${value})`} labelLine>
                  {statusData.map((entry) => <Cell key={entry.name} fill={entry.color} />)}
                </Pie>
                <Tooltip />
                <Legend />
              </PieChart>
            </ResponsiveContainer>
          </Box> : <Typography color="text.secondary" sx={{ textAlign: "center", mt: 10 }}>No orders match the selected filters.</Typography>}
        </Paper>
      </Grid>
    </Grid>
  );
}
