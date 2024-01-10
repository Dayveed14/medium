import { Link, useNavigate } from "react-router-dom";
import img from "../../images/userLogo.png";
import { GoSearch } from "react-icons/go";
import { FaRegPenToSquare } from "react-icons/fa6";
import { CiBellOn } from "react-icons/ci";
import img1 from "../../images/user.png";
import { useState } from "react";
import Overlay from "../Overlay";
import Popover from "react-bootstrap/Popover";
import OverlayTrigger from "react-bootstrap/OverlayTrigger";
import { BsFillPersonFill } from "react-icons/bs";

function UserNav() {
  const user = JSON.parse(sessionStorage.getItem("user"));
  const authorImage = user ? `http://localhost:4000${user.image}` : img1;
  const navigate = useNavigate();
  const [showLoginOverlay, setShowLoginOverlay] = useState(false);
  const [showRegisterOverlay, setShowRegisterOverlay] = useState(false);
  const [showEmailSignUp, setShowEmailSignUp] = useState(false);
  const [showEmailSignIn, setShowEmailSignIn] = useState(false);

  const openLoginOverlay = () => setShowLoginOverlay(true);
  const closeLoginOverlay = () => setShowLoginOverlay(false);
  const openRegisterOverlay = () => setShowRegisterOverlay(true);
  const closeRegisterOverlay = () => setShowRegisterOverlay(false);
  const openEmailSignIn = () => setShowEmailSignIn(true);
  const closeEmailSignIn = () => setShowEmailSignIn(false);
  const openEmailSignUp = () => setShowEmailSignUp(true);
  const closeEmailSignUp = () => setShowEmailSignUp(false);

  const handleLogout = () => {
    navigate("/");
    sessionStorage.removeItem("user");
  };

  return (
    <div className="usernav">
      <div className="userNavLeft">
        {user ? (
          <Link to="/userhome">
            <img src={img} alt="" />
          </Link>
        ) : (
          <Link to="/">
            <img src={img} alt="" />
          </Link>
        )}
        <div className="search-container">
          <div className="search-bar">
            <div className="search-icon">
              <GoSearch />
            </div>
            <input
              id="search"
              type="text"
              className="search-input"
              placeholder="Search..."
            />
          </div>
        </div>
      </div>
      <div className="userNavRight">
        {user ? (
          <Link to="/addpost" className="write">
            <FaRegPenToSquare />
            <span>Write</span>
          </Link>
        ) : (
          <Link className="write" onClick={openLoginOverlay}>
            <FaRegPenToSquare />
            <span>Write</span>
          </Link>
        )}
        {user ? (
          <Link className="notification">
            <CiBellOn />
          </Link>
        ) : (
          <div className="userLink">
            <Link className="signUp" onClick={openRegisterOverlay}>
              Sign Up
            </Link>
            <Link className="signIn" onClick={openLoginOverlay}>
              Sign In
            </Link>
          </div>
        )}
        <OverlayTrigger
          trigger="click"
          placement="bottom"
          overlay={
            <Popover id="popover-basic">
              <Popover.Body>
                {user ? (
                  <>
                    <Link to="/addpost" className="write mobilewrite">
                      <FaRegPenToSquare />
                      <span>Write</span>
                    </Link>
                    <Link to="/profile" className="popover-link">
                      <BsFillPersonFill /> Profile
                    </Link>
                    <Link onClick={handleLogout} className="popover-link">
                      Sign Out
                    </Link>
                  </>
                ) : (
                  <div>
                    <Link
                      className="write mobilewrite"
                      onClick={openLoginOverlay}
                    >
                      <FaRegPenToSquare />
                      <span>Write</span>
                    </Link>
                    <Link
                      to="/"
                      className="popover-link"
                      onClick={openLoginOverlay}
                    >
                      Sign In
                    </Link>
                  </div>
                )}
              </Popover.Body>
            </Popover>
          }
        >
          <div className="dropdown">
            <Link className="user-dropdown">
              <img src={authorImage} alt="" />
            </Link>
          </div>
        </OverlayTrigger>
      </div>
      {showLoginOverlay && (
        <Overlay
          handleClose={closeLoginOverlay}
          isLoginOverlay={true}
          openLoginOverlay={() => {}}
          isRegisterOverlay={false}
          isEmailSignUpOverlay={false}
          openEmailSignUp={() => {}}
          isEmailSignInOverlay={false}
          openEmailSignIn={openEmailSignIn}
          openRegisterOverlay={openRegisterOverlay}
        />
      )}
      {showEmailSignIn && (
        <Overlay
          handleClose={closeEmailSignIn}
          isLoginOverlay={false}
          openLoginOverlay={() => {}}
          isRegisterOverlay={false}
          openRegisterOverlay={() => {}}
          isEmailSignUpOverlay={false}
          openEmailSignUp={() => {}}
          isEmailSignInOverlay={true}
          openEmailSignIn={() => {}}
        />
      )}
      {showEmailSignUp && (
        <Overlay
          handleClose={closeEmailSignUp}
          isLoginOverlay={false}
          openLoginOverlay={() => {}}
          isRegisterOverlay={false}
          openRegisterOverlay={() => {}}
          isEmailSignUpOverlay={true}
          openEmailSignUp={() => {}}
          isEmailSignInOverlay={false}
          openEmailSignIn={() => {}}
        />
      )}
      {showRegisterOverlay && (
        <Overlay
          handleClose={closeRegisterOverlay}
          isLoginOverlay={false}
          isRegisterOverlay={true}
          openRegisterOverlay={() => {}}
          isEmailSignUpOverlay={false}
          isEmailSignInOverlay={false}
          openEmailSignIn={() => {}}
          openEmailSignUp={openEmailSignUp}
          openLoginOverlay={openLoginOverlay}
        />
      )}
    </div>
  );
}
export default UserNav;
