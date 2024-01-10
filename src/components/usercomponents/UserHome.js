import Footer from "../Footer";
import UserBlog from "./UserBlog";
import UserNav from "./UserNav";
function UserHome() {
  return (
    <div className="home-container userHome">
      <UserNav />
      <UserBlog />
      <Footer />
    </div>
  );
}
export default UserHome;
