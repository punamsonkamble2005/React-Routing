import React from "react";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Box from "@mui/material/Box";

import { Navigate, Route, Routes } from "react-router";

import Categories from "./Categories";
import PList from "./PList";
import ProductDetails from "./ProductDetails";
import FilterByBrand from "./FilterByBrand";
import FilterByPrice from "./FilterByPrice";
import FilterByRating from "./FilterByRating";

const Estore = () => {
  return (
    <Container sx={{ mt: 3 }}>
      <Grid container spacing={2}>
        {/* Left Side - Categories & Filters */}
        <Grid size={{ xs: 12, md: 4, lg: 3 }}>
          <Stack spacing={2}>
            <Paper sx={{ padding: 2 }}>
              <h3>Categories</h3>
              <Box sx={{ height: "400px", overflow: "auto" }}>
                <Categories />
              </Box>
            </Paper>

            <Paper sx={{ padding: 2 }}>
              <h3>Filter by Brand</h3>
              <Box sx={{ height: "400px", overflow: "auto" }}>
                <FilterByBrand />
              </Box>
            </Paper>

            <Paper sx={{ padding: 2 }}>
              <h3>Filter by Price</h3>
              <Box sx={{ maxHeight: "400px", overflow: "auto" }}>
                <FilterByPrice />
              </Box>
            </Paper>

            <Paper sx={{ padding: 2 }}>
              <h3>Filter by Rating</h3>
              <Box sx={{ maxHeight: "400px", overflow: "auto" }}>
                <FilterByRating />
              </Box>
            </Paper>
          </Stack>
        </Grid>

        {/* Right Side - Products and Details */}
        <Grid size={{ xs: 12, md: 8, lg: 9 }}>
          <Routes>
            <Route index element={<Navigate to="/all" replace />} />

            <Route path="all" element={<PList />} />

            <Route path=":category" element={<PList />} />

            <Route path="details/:productId" element={<ProductDetails />} />
          </Routes>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Estore;
