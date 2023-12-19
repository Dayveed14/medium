import { Outlet, Navigate } from "react-router-dom";

const UserPrivateRoutes = () => {
  const user = JSON.parse(sessionStorage.getItem("user"));
  const role = user ? user.role : undefined;

  if (role) {
    return <Outlet />;
  } else {
    return <Navigate to="/" />;
  }
};

export default UserPrivateRoutes;
