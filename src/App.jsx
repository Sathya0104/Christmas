import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { useEffect } from "react";

import SignUp from "./components/SignUp";
import LogIn from "./components/LogIn";
import Home from "./components/Home";
import Auth from "./components/Auth";

import "./App.css";

const App = () => {

  useEffect(() => {
    const createParticle = (className) => {
      const el = document.createElement("div");
      el.className = className;
      el.style.left = Math.random() * window.innerWidth + "px";
      el.style.animationDuration = 5 + Math.random() * 10 + "s";
      el.style.opacity = Math.random();
      document.body.appendChild(el);

      setTimeout(() => el.remove(), 15000);
    };

    const interval = setInterval(() => {
      createParticle("snowflake");
      createParticle("star");
    }, 200);

    return () => clearInterval(interval);
  }, []);

  return (
    <Router>
      <Routes>
        <Route path="/login" element={<LogIn />} />
        <Route path="/signup" element={<SignUp />} />
        <Route
          path="/"
          element={
            <Auth>
              <Home />
            </Auth>
          }
        />
      </Routes>
    </Router>
  );
};

export default App;
