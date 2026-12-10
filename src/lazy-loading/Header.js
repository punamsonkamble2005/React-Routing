import React from "react";
import { Link } from "react-router";
import Stack from "@mui/material/Stack";
const Header = () => {
  return (
    <Stack spacing={2}>
      <Link to="/"> Home</Link>
      <Link to="/about"> About</Link>
      <Link to="/services"> Services</Link>
      <Link to="/contact"> Contact</Link>
    </Stack>
  );
};
export default Header;
