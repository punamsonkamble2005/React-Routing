import React from "react";
import PlayerList from "./PlayerList";
import PlayerProfile from "./PlayerProfile";

import { Route, Routes } from "react-router";

import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";

const PlayerTask = () => {
  return (
    <Container>
      <Grid container spacing={2}>
        {/* Left Side */}
        <Grid size={{ xs: 12, md: 4, lg: 3 }}>
          <Paper sx={{ p: 2, bgcolor: "success.main" }}>
            <PlayerList />
          </Paper>
        </Grid>

        {/* Right Side */}
        <Grid size={{ xs: 12, md: 8, lg: 9 }}>
          <Paper sx={{ p: 2, bgcolor: "secondary.main" }}>
            <Routes>
              <Route path="/:id" element={<PlayerProfile />} />
            </Routes>
          </Paper>
        </Grid>
      </Grid>
    </Container>
  );
};

export default PlayerTask;
