import React from "react";
import { Link, NavLink } from "react-router";
export const MenuLink = ({ children, ...props }) => (
  <NavLink
    style={({ isActive }) => ({
      padding: 2,
      margin: 5,
      color: isActive ? "#0009" : "#000",
    })}
    {...props}
  >
    {children}
  </NavLink>
);
const Header = () => {
  return (
    <header
      style={{
        padding: 20,
        display: "flex",
        justifyContent: "space-between",
        alignItems: "center",
      }}
    >
      <figure>
        <img style={{ width: 100 }} src="" />
      </figure>
      <nav>
        <MenuLink to="/"> </MenuLink>
        <MenuLink to="/aboutme"> AboutMe</MenuLink>
        <MenuLink to="/myeducation"> MyEducation</MenuLink>
        <MenuLink to="/skills"> Skills</MenuLink>
      </nav>
    </header>
  );
};
export default Header;
