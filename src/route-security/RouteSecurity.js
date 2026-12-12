import React, { useState } from "react";
import { Navigate, Route, Routes } from "react-router";
import Home from "./Home";
import Contact from "./Contact";
import Dashboard from "./Dashboard";
import Profile from "./Profile";
import Login from "./Login";
import Header from "./Header";
const RouteSecurity = () => {
  const [isAuth, setIsAuth] = useState(false);
  const PrivateRoute = ({ children }) =>
    isAuth ? children : <Navigate to="/login" />;
  return (
    <>
      <Header isAuth={isAuth} setIsAuth={setIsAuth} />
      <h3> Route Security</h3>
      <Routes>
        <Route index element={<Home />} />
        <Route path="contact" element={<Contact />} />
        <Route path="login" element={<Login setIsAuth={setIsAuth} />} />
        <Route
          path="dashboard"
          element={
            <PrivateRoute>
              <Dashboard />
            </PrivateRoute>
          }
        />
        <Route
          path="profile"
          element={
            <PrivateRoute>
              <Profile />
            </PrivateRoute>
          }
        />
      </Routes>
    </>
  );
};
export default RouteSecurity;
