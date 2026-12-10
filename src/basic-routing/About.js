import React from "react";
import { Outlet } from "react-router";
import { MenuLink } from "./Header";
const About = () => {
  return (
    <>
      <h3> Welcome to About </h3>
      <p> {"About content".repeat(90)}</p>
      <hr />
      <MenuLink end to="/about/">
        Overview
      </MenuLink>
      {/* <MenuLink end to="/about/overview">
        Overview */}
      {/* </MenuLink> */}
      <MenuLink to="/about/team"> Team</MenuLink>
      <Outlet />
    </>
  );
};
export default About;
