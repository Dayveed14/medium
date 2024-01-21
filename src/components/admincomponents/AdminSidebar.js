import "../../css/Admin.css";
import { useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
function AdminSidebar() {
  const navigate = useNavigate();
  const user = JSON.parse(sessionStorage.getItem("user"));
  const handleLogout = () => {
    sessionStorage.removeItem("user");
    alert("Logging out...");
  };

  useEffect(() => {
    if (!user) {
      navigate("/");
    }
  }, [user, navigate]);

  return (
    <aside className="sidebar">
      <div className="adminNav">
        <ul>
          <li>
            <Link to="/dashboard">Dashboard</Link>
          </li>
          <li>
            <Link to="/adduser">Create Users</Link>
          </li>
          <li>
            <Link to="/adminaddpost">Create Posts</Link>
          </li>
          <li>
            <Link to={`/editprofile/${user._id}`}>Edit Profile</Link>
          </li>
          <li>
            <Link onClick={handleLogout}>Logout</Link>
          </li>
        </ul>
      </div>
    </aside>
  );
}

export default AdminSidebar;
