import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Paper from "@mui/material/Paper";
import Box from "@mui/material/Box";
import { NavLink, useNavigate } from "react-router";
import IconButton from "@mui/material/IconButton";
import LogoutIcon from "@mui/icons-material/Logout";
const Link = ({ children, ...props }) => (
  <NavLink
    style={({ isActive }) => ({
      color: isActive ? "#ccc" : "#fff",
      textDecoration: "none",
    })}
    {...props}
  >
    {children}
  </NavLink>
);
const Header = ({ isAuth, setIsAuth }) => {
  const navigate = useNavigate();
  const handleLogout = () => {
    setIsAuth(false);
    navigate("/login", { replace: true });
  };
  return (
    <Container component="header" maxWidth>
      <Paper sx={{ bgcolor: "primary.main", padding: 2 }}>
        <Stack
          direction="row"
          sx={{ justifyContent: "space-between", alignItems: "center" }}
        >
          <figure>
            <img
              src="https://tse4.mm.bing.net/th/id/OIP.ayACpdslq2Oq9hSUQnfMWQHaF1?r=0&pid=Api&h=220&P=0"
              style={{ width: 100, height: 100 }}
            />
          </figure>
          <Stack direction="row" spacing={2}>
            <Link to="/"> Home</Link>
            {!isAuth && <Link to="/login"> Login</Link>}
            <Link to="/contact"> Contact</Link>
          </Stack>
          <Stack direction="row" spacing={2}>
            {isAuth && (
              <>
                <Link to="/dashboard"> Dashboard</Link>
                <Link to="/profile"> Profile</Link>
                {/* <IconButton onClick={handleLogout}></IconButton> */}
                <IconButton onClick={handleLogout}>
                  <LogoutIcon sx={{ color: "white" }} />
                </IconButton>
              </>
            )}
          </Stack>
        </Stack>
      </Paper>
    </Container>
  );
};
export default Header;
