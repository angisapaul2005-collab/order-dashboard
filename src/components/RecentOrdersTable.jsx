import React from "react";
import {
  Box, Chip, Paper, Table, TableBody, TableCell, TableContainer,
  TableHead, TableRow, Typography,
} from "@mui/material";

const STATUS_META = {
  Completed: { color: "#256c3b", bg: "#e8f5e9", dot: "#2e7d32" },
  Processing: { color: "#075c91", bg: "#e1f5fe", dot: "#0288d1" },
  Pending: { color: "#9a5700", bg: "#fff3e0", dot: "#ed8b00" },
  Cancelled: { color: "#a32020", bg: "#ffebee", dot: "#d32f2f" },
};

export default function RecentOrdersTable({ orders }) {
  return (
    <Paper component="section" aria-label="Recent orders" sx={{ p: 2.5, borderRadius: 3 }} elevation={1}>
      <Box display="flex" alignItems="center" justifyContent="space-between" sx={{ mb: 1.5 }}>
        <Typography variant="h6" fontWeight={700}>Recent Orders</Typography>
        <Typography variant="body2" color="text.secondary">{orders.length} orders</Typography>
      </Box>
      <TableContainer>
        <Table size="small" aria-label="Recent orders table">
          <TableHead><TableRow>
            <TableCell>Order ID</TableCell><TableCell>Customer</TableCell><TableCell>Category</TableCell>
            <TableCell>Date</TableCell><TableCell align="right">Amount</TableCell><TableCell>Status</TableCell>
          </TableRow></TableHead>
          <TableBody>
            {orders.length ? orders.map((order) => {
              const meta = STATUS_META[order.status];
              return <TableRow key={order.id} hover>
                <TableCell sx={{ fontWeight: 600 }}>{order.id}</TableCell>
                <TableCell>{order.customer}</TableCell><TableCell>{order.category}</TableCell>
                <TableCell>{new Date(`${order.date}T00:00:00`).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" })}</TableCell>
                <TableCell align="right">₹{order.amount.toLocaleString("en-IN")}</TableCell>
                <TableCell><Chip size="small" label={<Box display="flex" alignItems="center" gap={0.75}><Box component="span" sx={{ width: 8, height: 8, borderRadius: "50%", bgcolor: meta.dot }} />{order.status}</Box>} sx={{ bgcolor: meta.bg, color: meta.color, fontWeight: 600 }} /></TableCell>
              </TableRow>;
            }) : <TableRow><TableCell colSpan={6} align="center" sx={{ py: 4, color: "text.secondary" }}>No orders match these filters.</TableCell></TableRow>}
          </TableBody>
        </Table>
      </TableContainer>
    </Paper>
  );
}
