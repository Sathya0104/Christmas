import Box from '@mui/material/Box';
import Paper from '@mui/material/Paper';
import VisibilityOffIcon from '@mui/icons-material/VisibilityOff';
import VisibilityIcon from '@mui/icons-material/Visibility';
import Button from '@mui/material/Button';
import TextField from '@mui/material/TextField';
import Typography from '@mui/material/Typography';
import IconButton from '@mui/material/IconButton';
import InputAdornment from '@mui/material/InputAdornment';
import { Link } from 'react-router-dom';
import { v4 as uuidv4 } from 'uuid';
import { useState } from 'react';
import './SignUp.css';

const SignUp = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const handleEmailChange = (event) => {
    setEmail(event.target.value);
  };

  const handlePasswordChange = (event) => {
    setPassword(event.target.value);
  };

  const handleTogglePasswordVisibility = () => {
    setShowPassword(!showPassword);
  };

  const id =uuidv4(); 

  const handleSubmit = async (event) => {
    event.preventDefault();
    const userDetails = {id,email, password}
    const url = 'http://localhost:3000/users'
    const options = {
      method: 'POST',
      body: JSON.stringify(userDetails),
    }
    const response = await fetch(url, options)
    try{
      if(response.ok === true) {
    // alert("Sucessfully Registered")
    // console.log('Email:', email);
    // console.log('Password:', password);
    // console.log("Id :" ,  id)
    } else {
      console.log("error occured")
    }
    } 
    catch(error){
      console.log(error)
    }
  };

  return (
    <div className="main-container">
      <Box
          sx={{
            width: "100%",
            display: "flex",
            justifyContent: "center",
            alignItems: "center",
            // p:2,
            mr:10,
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
            SignUp
          </Typography>
          <form onSubmit={handleSubmit}>
            <TextField
              id="email"
              label="Email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={handleEmailChange}
              fullWidth
              margin="normal"
              required
            />
            <TextField
              id="password"
              label="Password"
              type={showPassword ? 'text' : 'password'}
              autoComplete={showPassword ? "new-password" : "new-password"}
              value={password}
              onChange={handlePasswordChange}
              fullWidth
              margin="normal"
              required
              InputProps={{
                endAdornment: (
                  <InputAdornment position="end">
                    <IconButton
                      aria-label="toggle password visibility"
                      onClick={handleTogglePasswordVisibility}
                      edge="end"
                    >
                      {showPassword ? <VisibilityIcon /> : <VisibilityOffIcon />}
                    </IconButton>
                  </InputAdornment>
                ),
              }}
            />
            <Button
              type="submit"
              variant="contained"
              color="primary"
              fullWidth
              sx={{ mt: 2 }}
            >
              Sign Up
            </Button>
          </form>
          
            <Typography sx={{mt:2}}>Already have an account?   
                <Link to="/login" style={{ textDecoration: 'none', color: '#1976d2'}}>
                        Log in
                </Link>
            </Typography>
        </Paper>
      </Box>
    </div>
  );
};

export default SignUp;


