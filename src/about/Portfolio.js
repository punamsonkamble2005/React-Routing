import React from "react";
import { Routes, Route } from "react-router";
import Welcome from "./Welcome";
import MyEducation from "./MyEducation";
import Footer from "./Footer";
import Header from "./Header";
import AboutMe from "./AboutMe";
import Skills from "./Skills";

const Portfolio = () => {
  return (
    <>
      {/* <h1 style={{ textAlign: "center", color: "#94A3B8", fontSize: 44 }}>
        {" "}
        MY PORTFOLIO
      </h1> */}
      <Header />
      <main>
        <Routes>
          <Route element={<Welcome />} index />
          <Route element={<AboutMe />} path="aboutme" />

          <Route element={<MyEducation />} path="myeducation" />
          <Route element={<Skills />} path="skills" />
        </Routes>
      </main>
      <Footer />
    </>
  );
};
export default Portfolio;
