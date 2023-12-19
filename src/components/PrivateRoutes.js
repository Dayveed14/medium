import { Outlet, Navigate } from "react-router-dom";

const PrivateRoutes = () => {
  const user = JSON.parse(sessionStorage.getItem("user"));
  const role = user ? user.role : undefined;

  if (role === "admin") {
    return <Outlet />;
  } else if (role) {
    return <Navigate to="/userhome" />;
  } else {
    return <Navigate to="/adminlogin" />;
  }
};

export default PrivateRoutes;
