import Container from "@mui/material/Container";
import Grid from "@mui/material/Grid";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import React, { useState } from "react";
import { useNavigate } from "react-router";
import MenuItem from "@mui/material/MenuItem";
const Login = ({ setIsAuth, setRole }) => {
  const navigate = useNavigate();

  const [user, setUser] = useState({
    username: "",
    password: "",
    role: "admin",
  });

  const handleLogin = () => {
    if (user.username === "abc" && user.password === "abcd123") {
      setIsAuth(true);
      setRole(user.role);

      if (user.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/customer");
      }
    } else {
      alert("Invalid username or password");
    }
  };

  return (
    <Container>
      <Grid container spacing={2}>
        <Grid size={12}>
          <TextField
            fullWidth
            label="Username"
            value={user.username}
            onChange={(e) => setUser({ ...user, username: e.target.value })}
          />
        </Grid>

        <Grid size={12}>
          <TextField
            fullWidth
            label="Password"
            type="password"
            value={user.password}
            onChange={(e) => setUser({ ...user, password: e.target.value })}
          />
        </Grid>

        <Grid size={12}>
          <TextField
            select
            fullWidth
            label="Select Role"
            value={user.role}
            onChange={(e) => setUser({ ...user, role: e.target.value })}
          >
            <MenuItem value="admin">Admin</MenuItem>
            <MenuItem value="customer">Customer</MenuItem>
          </TextField>
        </Grid>

        <Grid size={12}>
          <Button variant="contained" onClick={handleLogin}>
            Login
          </Button>
        </Grid>
      </Grid>
    </Container>
  );
};

export default Login;
