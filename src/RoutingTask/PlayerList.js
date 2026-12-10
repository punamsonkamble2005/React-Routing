import React from "react";
import Box from "@mui/material/Box";
import { Link, useSearchParams } from "react-router";
import data from "./players.json";
import Card from "@mui/material/Card";
import Grid from "@mui/material/Grid";

const Player = ({ id, team, role, name, thumbnail, age }) => {
  return (
    <Card sx={{ height: "100%" }}>
      <Link
        to={`/details/${id}`}
        style={{ color: "#000", textDecoration: "none" }}
      >
        <img
          src={thumbnail}
          alt={name}
          style={{
            width: "100%",
            height: 200,
            objectFit: "contain",
          }}
        />

        <Box sx={{ p: 2 }}>
          <h3>{name}</h3>
          <p>
            <b>Team:</b> {team}
          </p>
          <p>
            <b>Role:</b> {role}
          </p>
          <p>
            <b>Age:</b> {age}
          </p>
        </Box>
      </Link>
    </Card>
  );
};

const PlayerList = () => {
  const [searchParams] = useSearchParams();

  const team = searchParams.get("team");
  const age = searchParams.get("age");

  const players = data.categories.flatMap((cat) => cat.players);

  const filteredPlayers = players.filter((p) => {
    if (team && age) {
      return team.includes(p.team) && age.includes(p.age);
    } else if (team) {
      return team.includes(p.team);
    } else if (age) {
      return age.includes(p.age);
    } else {
      return true;
    }
  });

  return (
    <>
      <h2>Player List</h2>

      <Grid container spacing={2}>
        {filteredPlayers.map((p) => (
          <Grid size={{ xs: 12, sm: 6, md: 4 }} key={p.id}>
            <Player {...p} />
          </Grid>
        ))}
      </Grid>

      {filteredPlayers.length === 0 && <h3>No Players Found</h3>}
    </>
  );
};

export default PlayerList;
