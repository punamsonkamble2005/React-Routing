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
        <img
          style={{ width: 100 }}
          src="https://s.yimg.com/fz/api/res/1.2/PpAMkcQS22ps2ORL32V0eA--~C/YXBwaWQ9c3JjaGRkO2ZpPWZpbGw7aD00MTI7cHhvZmY9NTA7cHlvZmY9MTAwO3E9ODA7c3M9MTt3PTM4OA--/https://i.pinimg.com/736x/f4/dc/9b/f4dc9b54a53946dc4895ae352be59cf3.jpg"
        />
      </figure>
      <nav>
        <MenuLink to="/"> Home</MenuLink>
        <MenuLink to="/about"> About</MenuLink>
        <MenuLink to="/services">Services</MenuLink>
        <MenuLink to="/products"> Products</MenuLink>
        <MenuLink to="/contact">Contact</MenuLink>
      </nav>
    </header>
  );
};
export default Header;
