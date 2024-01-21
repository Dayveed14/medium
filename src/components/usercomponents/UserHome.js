import UserBlog from "./UserBlog";
import UserNav from "./UserNav";
function UserHome() {
  return (
    <div className="home-container userHome">
      <UserNav />
      <UserBlog />
    </div>
  );
}
export default UserHome;
