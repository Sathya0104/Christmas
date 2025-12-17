import Box from "@mui/material/Box";
import Paper from "@mui/material/Paper";
import VisibilityOffIcon from "@mui/icons-material/VisibilityOff";
import VisibilityIcon from "@mui/icons-material/Visibility";
import Button from "@mui/material/Button";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import IconButton from "@mui/material/IconButton";
import InputAdornment from "@mui/material/InputAdornment";
import Cookies from "js-cookie";
import { useState } from "react";
import { useNavigate ,Link } from "react-router-dom";
import "./LogIn.css";

const LogIn = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();


  const handleTogglePasswordVisibility = () => {
    setShowPassword((prev) => !prev);
  };

  const onSubmitSuccess = (jwtToken) => {
    Cookies.set("jwt_token", jwtToken, { expires: 30 });
    console.log("Login successful, token stored");
  };



  const handleSubmit = async (event) => {
    event.preventDefault();

    const userDetails = { email, password };

    try {
      const response = await fetch("http://localhost:3000/users", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userDetails),
      });

      const data = await response.json();

      if (response.ok) {
        onSubmitSuccess(data.jwt_token);
        navigate('/')
      } else {
    
        console.log("Invalid Creditanls ")
      }
    } catch (error) {
      console.log("Something went wrong. Please try again.",error);
    }
  };

  return (
    <div className="main-container ">
        <Box
          sx={{
            width: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            p:2,
          }}
        >
        <Paper
          sx={{
            p: {xs:2, sm:4, md: 6, lg:8 },
            width: "100%",
            maxWidth: 380,
            borderRadius: 2,
            m:2,
          }}
        >

          <Typography variant="h5" align="center" gutterBottom>
            Log In
          </Typography>

          <form onSubmit={handleSubmit}>
            <TextField
              label="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              fullWidth
              margin="normal"
              required
            />

            <TextField
              label="Password"
              type={showPassword ? "text" : "password"}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              fullWidth
              margin="normal"
              required
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton onClick={handleTogglePasswordVisibility}>
                      {showPassword ? <VisibilityIcon /> : <VisibilityOffIcon />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
                <Button type="submit" variant="contained" fullWidth sx={{ mt: 2 }}>
              Log In
            </Button>
          </form>

          <Typography sx={{ mt: 2 }} align="center">
            Don't have an account? 
            <Link to="/signup" style={{ textDecoration: 'none', color: '#1976d2'}}>
            Sign Up
            </Link>
            
          </Typography>
        </Paper>
      </Box>
    </div>
  );
};

export default LogIn;

