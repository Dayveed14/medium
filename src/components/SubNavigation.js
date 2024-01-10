import logo from "../images/mediumLogo.png";
import { Link } from "react-router-dom";
import { useState } from "react";
import Overlay from "./Overlay";

function SubNavigation() {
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

  return (
    <div className="topNav2">
      <nav className="subnav">
        <Link to="/" className="nav-left">
          <img src={logo} alt="" />
        </Link>
        <div className="nav-right">
          <ul>
            <li className="childlink">
              <Link to="/our-story">Our Story</Link>
            </li>
            <li className="childlink">
              <Link to="/membership">Membership</Link>
            </li>
            <li className="childlink">
              <Link to="/write">Write</Link>
            </li>
            <li className="childlink">
              <Link to="" onClick={openLoginOverlay}>
                Sign in
              </Link>
            </li>
            <li>
              <Link to="" className="nav_button2" onClick={openRegisterOverlay}>
                Get Started
              </Link>
            </li>
          </ul>
        </div>
      </nav>
      {showLoginOverlay && (
        <Overlay
          handleClose={closeLoginOverlay}
          isLoginOverlay={true}
          openEmailSignIn={openEmailSignIn}
          openRegisterOverlay={openRegisterOverlay}
        />
      )}
      {showRegisterOverlay && (
        <Overlay
          handleClose={closeRegisterOverlay}
          isRegisterOverlay={true}
          openEmailSignUp={openEmailSignUp}
          openLoginOverlay={openLoginOverlay}
        />
      )}
      {showEmailSignIn && (
        <Overlay
          handleClose={closeEmailSignIn}
          isEmailSignInOverlay={true}
          // openLoginOverlay={openLoginOverlay}
          // openRegisterOverlay={openRegisterOverlay}
        />
      )}
      {showEmailSignUp && (
        <Overlay
          handleClose={closeEmailSignUp}
          isEmailSignUpOverlay={true}
          // openLoginOverlay={openLoginOverlay}
          // openRegisterOverlay={openRegisterOverlay}
        />
      )}
    </div>
  );
}

export default SubNavigation;
