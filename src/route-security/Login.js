import Container from "@mui/material/Container";
import Card from "@mui/material/Card";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import Stack from "@mui/material/Stack";
import { useState } from "react";
import { useNavigate } from "react-router";
const Login = ({ setIsAuth }) => {
  const navigate = useNavigate();
  const [user, setUser] = useState({
    userName: "",
    password: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setUser((user) => ({ ...user, [name]: value }));
  };
  const handleLogin = () => {
    if (user?.userName === "abc" && user?.password === "abcd123") {
      // login
      setIsAuth(true);
      navigate("/dashboard");
    } else {
      // not login
      alert("invalid password");
    }
  };
  return (
    <Container>
      <Paper sx={{ padding: 3 }}>
        <h3> Login component</h3>
        <Stack spacing={3}>
          <TextField
            fullWidth
            label="UserName"
            variant="outlined"
            name="userName"
            onChange={handleChange}
          />
          <TextField
            fullWidth
            label="Password"
            type="password"
            variant="outlined"
            name="password"
            onChange={handleChange}
          />
          <Button onClick={handleLogin} variant="contained">
            Login
          </Button>
        </Stack>
      </Paper>
    </Container>
  );
};
export default Login;
