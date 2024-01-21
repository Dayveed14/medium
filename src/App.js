import "./App.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./components/Home";
import Profile from "./components/Profile";
import UserHome from "./components/usercomponents/UserHome";
import Addpost from "./components/usercomponents/Addpost";
import SinglePost from "./components/usercomponents/SinglePost";
import Dashboard from "./components/admincomponents/Dashboard";
import AdminAddPost from "./components/admincomponents/AdminAddPost";
import AdminLogin from "./components/admincomponents/AdminLogin";
import UserEdit from "./components/usercomponents/UserEdit";
import AddUser from "./components/admincomponents/AddUser";
import EditUsers from "./components/admincomponents/EditUsers";
import EditPost from "./components/admincomponents/EditPost";
import PrivateRoutes from "./components/PrivateRoutes";
import UserPrivateRoutes from "./components/usercomponents/UserPrivateRoutes";
import EditProfile from "./components/EditProfile";
// import Wrapper from "./components/Wrapper";

function App() {
  return (
    // <Wrapper />
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/singlepost/:postId" element={<SinglePost />} />

        {/* Admin Routes */}
        <Route element={<PrivateRoutes />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/adminaddpost" element={<AdminAddPost />} />
          <Route path="/adduser" element={<AddUser />} />
          <Route path="/editusers/:userId" element={<EditUsers />} />
          <Route path="/editpost/:postId" element={<EditPost />} />
        </Route>

        {/* User Routes */}
        <Route element={<UserPrivateRoutes />}>
          <Route path="/userhome" element={<UserHome />} />
          <Route path="/addpost" element={<Addpost />} />
          <Route path="/useredit/:postId" element={<UserEdit />} />
          <Route path="/profile" element={<Profile />} />
          <Route path="/editprofile/:userId" element={<EditProfile />} />
        </Route>

        {/* Admin Login Route */}
        <Route path="/adminlogin" element={<AdminLogin />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
