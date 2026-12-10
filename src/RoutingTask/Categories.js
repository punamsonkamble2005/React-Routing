import React from "react";

import data from "./product.json";

import Stack from "@mui/material/Stack";
import Button from "@mui/material/Button";

import { NavLink } from "react-router";

const Categories = () => {
  return (
    <Stack spacing={2}>
      <NavLink
        to="/all"
        style={({ isActive }) => ({
          textDecoration: "none",
          color: isActive ? "black" : "inherit",
        })}
      >
        <Button variant="contained" fullWidth>
          All Categories
        </Button>
      </NavLink>

      {data.categories.map((cat) => (
        <NavLink
          key={cat.id}
          to={`/${cat.id}`}
          style={({ isActive }) => ({
            textDecoration: "none",
            color: isActive ? "black" : "inherit",
          })}
        >
          <Button variant="contained" fullWidth>
            {cat.category}
          </Button>
        </NavLink>
      ))}
    </Stack>
  );
};

export default Categories;
