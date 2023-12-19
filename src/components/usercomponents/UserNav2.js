import { Link, useNavigate } from "react-router-dom";
import img from "../../images/userLogo.png";
import { CiBellOn } from "react-icons/ci";
import { HiDotsHorizontal } from "react-icons/hi";
import Popover from "react-bootstrap/Popover";
import OverlayTrigger from "react-bootstrap/OverlayTrigger";
import { BsFillPersonFill } from "react-icons/bs";
import { useEffect } from "react";
function UserNav2({ handleFormSubmit }) {
  const navigate = useNavigate();
  const user = JSON.parse(sessionStorage.getItem("user"));
  alert("Logging Out...");

  const handleLogout = () => {
    sessionStorage.removeItem("user");
  };
  useEffect(() => {
    // Check if the user is logged in
    if (!user) {
      // If not logged in, redirect to the login page or another appropriate page
      navigate("/");
    }
  }, [user, navigate]);
  let fullname = user ? `${user.first_name} ${user.last_name}` : null;
  return (
    <div className="usernav borderBtm">
      <div className="usernav2">
        <div className="userNavLeft">
          <Link to="/userhome">
            <img src={img} alt="" />
          </Link>
          <span>
            <p>Draft in {fullname} </p>
          </span>
          {/* <span>
            <p> Saved</p>
          </span> */}
        </div>
        <div className="userNavRight">
          <div className="publish">
            <Link onClick={handleFormSubmit}>Publish</Link>
          </div>
          <Link>
            <HiDotsHorizontal />
          </Link>
          <Link>
            <CiBellOn />
          </Link>

          <OverlayTrigger
            trigger="click"
            placement="bottom"
            overlay={
              <Popover id="popover-basic">
                <Popover.Body>
                  <Link to="/profile" className="popover-link">
                    <BsFillPersonFill /> Profile
                  </Link>
                  <Link onClick={handleLogout} className="popover-link">
                    Sign Out
                  </Link>
                </Popover.Body>
              </Popover>
            }
          >
            <div className="dropdown">
              <Link className="user-dropdown">
                <img
                  src={user ? `http://localhost:4000${user.image}` : null}
                  alt=""
                />
              </Link>
            </div>
          </OverlayTrigger>
        </div>
      </div>
    </div>
  );
}
export default UserNav2;
