import React from "react";
import Header from "./Header";
import Home from "./Home";
import Footer from "./Footer";
import About from "./About";

import Product from "./Product";
import Contact from "./Contact";
import { Routes, Route } from "react-router";
import NotFound from "./NotFound";
import Services from "./services/Services";
import Team from "../about/Team";
import Overview from "../about/Overview";
const BasicRouting = () => {
  return (
    <>
      <Header />
      <main>
        <Routes>
          {/* http://localhost:3000/ */}
          <Route element={<Home />} index />
          {/* http://localhost:3000/about */}
          <Route element={<About />} path="about">
            <Route path="team" element={<Team />} />
            <Route path="overview" element={<Overview />} />
          </Route>
          {/* http://localhost:3000/services */}

          <Route element={<Services />} path="services/*" />
          <Route element={<Product />} path="products" />
          <Route element={<Contact />} path="contact" />
          {/* http://localhost:3000/servicesfjfjiodhgohoh */}

          <Route element={<NotFound />} path="*" />
        </Routes>
      </main>
      <Footer />
    </>
  );
};
export default BasicRouting;
