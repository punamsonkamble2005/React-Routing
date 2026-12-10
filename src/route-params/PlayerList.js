import React from "react";
import { NavLink } from "react-router";
import Button from "@mui/material/Button";
import data from "./players.json";
import Stack from "@mui/material/Stack";
const Link = ({ children, ...props }) => (
  <NavLink {...props}>
    <Button variant="contained" fullWidth>
      {children}
    </Button>
  </NavLink>
);
const PlayerList = () => {
  return (
    <>
      <h3> Player list</h3>
      <Stack spacing={2}>
        {data?.map((p, i) => (
          <Link to={`/${p?.id}`} key={i}>
            {p.name}
          </Link>
        ))}
      </Stack>
    </>
  );
};
export default PlayerList;
