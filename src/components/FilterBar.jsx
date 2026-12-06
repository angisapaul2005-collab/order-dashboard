import React from "react";
import {
  Button, FormControl, Grid, InputLabel, MenuItem, Paper, Select, Stack,
} from "@mui/material";
import FilterAltOffIcon from "@mui/icons-material/FilterAltOff";

export default function FilterBar({ dateRange, setDateRange, category, setCategory, status, setStatus, categories, onReset }) {
  return (
    <Paper component="section" aria-label="Order filters" sx={{ p: 2, mb: 2.5, borderRadius: 3 }} elevation={1}>
      <Grid container spacing={2} alignItems="center">
        <Grid item xs={12} sm={4} md={3}>
          <FormControl fullWidth size="small">
            <InputLabel id="date-range-label">Date range</InputLabel>
            <Select labelId="date-range-label" label="Date range" value={dateRange} onChange={(event) => setDateRange(event.target.value)}>
              <MenuItem value="all">All dates</MenuItem>
              <MenuItem value="7d">Last 7 days</MenuItem>
              <MenuItem value="30d">Last 30 days</MenuItem>
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} sm={4} md={3}>
          <FormControl fullWidth size="small">
            <InputLabel id="category-label">Category</InputLabel>
            <Select labelId="category-label" label="Category" value={category} onChange={(event) => setCategory(event.target.value)}>
              <MenuItem value="All">All categories</MenuItem>
              {categories.map((item) => <MenuItem key={item} value={item}>{item}</MenuItem>)}
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} sm={4} md={3}>
          <FormControl fullWidth size="small">
            <InputLabel id="status-label">Status</InputLabel>
            <Select labelId="status-label" label="Status" value={status} onChange={(event) => setStatus(event.target.value)}>
              <MenuItem value="All">All statuses</MenuItem>
              {["Completed", "Processing", "Pending", "Cancelled"].map((item) => <MenuItem key={item} value={item}>{item}</MenuItem>)}
            </Select>
          </FormControl>
        </Grid>
        <Grid item xs={12} md={3}>
          <Stack direction="row" justifyContent={{ xs: "flex-start", md: "flex-end" }}>
            <Button variant="outlined" startIcon={<FilterAltOffIcon />} onClick={onReset} size="small">Reset filters</Button>
          </Stack>
        </Grid>
      </Grid>
    </Paper>
  );
}
