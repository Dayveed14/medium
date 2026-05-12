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

  const handleLogout = () => {
    sessionStorage.removeItem("user");
  };
  useEffect(() => {
    if (!user) {
      alert("Logging Out...");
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
          <Link className="more">
            <HiDotsHorizontal />
          </Link>
          <Link className="more">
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
            }>
            <div className="dropdown">
              <Link className="user-dropdown">
                <img
                  src={
                    user
                      ? `https://mediunbackend-1.onrender.com${user.image}`
                      : null
                  }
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
