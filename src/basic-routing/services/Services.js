import React from "react";
import { Route, Routes } from "react-router";
import Designing from "./Designing";
import Legal from "./Legal";
import Marketing from "./Marketing";
import { MenuLink } from "../Header";
const Services = () => {
  return (
    <>
      <h3> Welcome to Services </h3>
      <p> {"Services content".repeat(90)}</p>
      <hr />
      <MenuLink to="/services/"> Designing</MenuLink>
      <MenuLink to="/services/marketing"> Marketing</MenuLink>
      <MenuLink to="/services/legal"> Legal</MenuLink>
      <section>
        <Routes>
          <Route index element={<Designing />} />
          <Route path="legal" element={<Legal />} />
          <Route path="marketing" element={<Marketing />} />
        </Routes>
      </section>
    </>
  );
};
export default Services;
