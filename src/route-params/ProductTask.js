import React from "react";
import ProductList from "./ProductList";
import ProductProfile from "./ProductProfile";

import { Route, Routes } from "react-router";

import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";

const ProductTask = () => {
  return (
    <Container>
      <Grid container spacing={2}>
        <Grid size={{ xs: 12, md: 4, lg: 3 }}>
          <Paper sx={{ p: 2, bgcolor: "success.main" }}>
            <ProductList />
          </Paper>
        </Grid>

        <Grid size={{ xs: 12, md: 8, lg: 9 }}>
          <Paper sx={{ p: 2, bgcolor: "secondary.main" }}>
            <Routes>
              <Route path="/:category" element={<ProductProfile />} />
            </Routes>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default ProductTask;
