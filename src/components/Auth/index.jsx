import Cookies from "js-cookie";
import { Navigate } from "react-router-dom";

const Auth = ({ children }) => {
  const token = Cookies.get("jwt_token"); // use your cookie name

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
};

export default Auth;
