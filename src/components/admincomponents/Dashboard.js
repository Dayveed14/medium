import AdminContent from "./AdminContent";
import AdminSidebar from "./AdminSidebar";
import "../../css/Admin.css";

function Dashboard() {
  return (
    <div className="admin-dashboard">
      <div className="userSidebar">
        <AdminSidebar />
      </div>
      <div className="main-content">
        <header className="adminHeader">
          <h1>Admin Dashboard</h1>
        </header>
        <main>
          <AdminContent />
        </main>
      </div>
      <div className="mobileadmin">
        <header className="mobileAdminHeader">
          <h1>Admin Dashboard</h1>
        </header>
        <div className="mobiledashbooard">
          <AdminSidebar />
          <div className="mobile-main-content">
            <header className="adminHeader">
              <h1>Admin Dashboard</h1>
            </header>
            <main>
              <AdminContent />
            </main>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;
