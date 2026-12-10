import React from "react";
import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import Box from "@mui/material/Box";

import { Navigate, Route, Routes } from "react-router";

import Players from "./Players";
import PlayerDetails from "./PlayerDetails";
import PlayerList from "./PlayerList";
import FilterByTeam from "./FilterByTeam";
import FilterByAge from "./FilterByAge";
const PStore = () => {
  return (
    <Container sx={{ mt: 3 }}>
      <Grid container spacing={2}>
        {/* Left Side - Categories & Filters */}
        <Grid size={{ xs: 12, md: 4, lg: 3 }}>
          <Stack spacing={2}>
            <Paper sx={{ padding: 2 }}>
              <h3> Players</h3>
              <Box sx={{ height: "400px", overflow: "auto" }}>
                <Players />
              </Box>
            </Paper>

            <Paper sx={{ padding: 2 }}>
              <h3>Filter by Team</h3>
              <Box sx={{ height: "400px", overflow: "auto" }}>
                <FilterByTeam />
              </Box>
            </Paper>

            <Paper sx={{ padding: 2 }}>
              <h3>Filter by Age</h3>
              <Box sx={{ maxHeight: "400px", overflow: "auto" }}>
                <FilterByAge />
              </Box>
            </Paper>

            <Paper sx={{ padding: 2 }}>
              {/* <h3>Filter by Rating</h3> */}
              <Box sx={{ maxHeight: "400px", overflow: "auto" }}>
                {/* <FilterByRating /> */}
              </Box>
            </Paper>
          </Stack>
        </Grid>

        {/* Right Side - Products and Details */}
        <Grid size={{ xs: 12, md: 8, lg: 9 }}>
          <Routes>
            <Route index element={<Navigate to="/all" replace />} />

            <Route path="all" element={<PlayerList />} />

            <Route path=":category" element={<PlayerList />} />

            <Route path="details/:playerId" element={<PlayerDetails />} />
          </Routes>
        </Grid>
      </Grid>
    </Container>
  );
};
export default PStore;
