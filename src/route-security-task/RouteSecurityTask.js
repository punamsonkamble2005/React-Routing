import React, { useState } from "react";
import { Navigate, Route, Routes, Link } from "react-router";

import Login from "./Login";
import AdminDashboard from "./AdminDashboard";
import CustomerDashboard from "./CustomerDashboard";

const RouteSecurity = () => {
  const [isAuth, setIsAuth] = useState(false);
  const [role, setRole] = useState("");

  const PrivateRoute = ({ children, allowedRole }) => {
    if (!isAuth) {
      return <Navigate to="/login" />;
    }

    if (role !== allowedRole) {
      return <Navigate to="/" />;
    }

    return children;
  };

  return (
    <Routes>
      <Route
        path="/login"
        element={<Login setIsAuth={setIsAuth} setRole={setRole} />}
      />

      <Route
        path="/admin"
        element={
          <PrivateRoute allowedRole="admin">
            <AdminDashboard />
          </PrivateRoute>
        }
      />

      <Route
        path="/customer"
        element={
          <PrivateRoute allowedRole="customer">
            <CustomerDashboard />
          </PrivateRoute>
        }
      />

      <Route
        path="/"
        element={
          <>
            <h2>Home Page</h2>
            <Link to="/login">Go to Login</Link>
          </>
        }
      />
    </Routes>
  );
};

export default RouteSecurity;
