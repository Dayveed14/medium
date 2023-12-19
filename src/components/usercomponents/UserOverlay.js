import { FaGoogle } from "react-icons/fa";
import { MdOutlineEmail } from "react-icons/md";
import { FaTwitter } from "react-icons/fa";
import { FaFacebook } from "react-icons/fa";
import { FaApple } from "react-icons/fa";
import { Link } from "react-router-dom";
import LoginForm from "../LoginForm";
import SignUpForm from "../SignUpForm";

function UserOverlay({
  handleClose,
  isLoginOverlay,
  openLoginOverlay,
  isRegisterOverlay,
  openRegisterOverlay,
  isEmailSignUpOverlay,
  openEmailSignUp,
  isEmailSignInOverlay,
  openEmailSignIn,
}) {
  return (
    <div className="overlay" onClick={handleClose}>
      <div className="overlayForm"></div>
      <div className="overlay-content">
        <h4>
          {(isLoginOverlay && "Welcome Back") ||
            (isRegisterOverlay && "Join Medium") ||
            (isEmailSignInOverlay && "Sign In") ||
            (isEmailSignUpOverlay && "Sign Up")}
        </h4>
        {(isLoginOverlay && (
          <div className="socialLinks">
            <Link to="/">
              <FaGoogle /> Sign in with Google
            </Link>
            <Link to="/">
              <FaFacebook /> Sign in with Facebook
            </Link>
            <Link to="/">
              <FaApple /> Sign in with Apple
            </Link>
            <Link to="/">
              <FaTwitter /> Sign in with Twitter
            </Link>
            <Link onClick={openEmailSignIn}>
              <MdOutlineEmail /> Sign in with Email
            </Link>
          </div>
        )) ||
          (isRegisterOverlay && (
            <div className="socialLinksRegister">
              <Link to="/">
                <FaGoogle /> Sign up with Google
              </Link>
              <Link to="/">
                <FaFacebook /> Sign up with Facebook
              </Link>
              <Link onClick={openEmailSignUp}>
                <MdOutlineEmail /> Sign up with Email
              </Link>
            </div>
          )) ||
          (isEmailSignInOverlay && <LoginForm />) ||
          (isEmailSignUpOverlay && <SignUpForm />)}
        <div className="more">
          {(isLoginOverlay && (
            <div>
              <div className="moreLinks">
                <p className="moreAcc">
                  No account?{" "}
                  <span>
                    <Link onClick={openRegisterOverlay}>Create one</Link>
                  </span>
                </p>
              </div>
              <div className="forgotSection">
                <p>
                  Forgot email or trouble signing in? <Link>Get help</Link>.
                </p>
                <p>
                  Click “Sign in” to agree to Medium’s{" "}
                  <Link>Terms of Service</Link> and acknowledge that <br />{" "}
                  Medium’s <Link>Privacy Policy</Link> applies to you.
                </p>
              </div>
            </div>
          )) ||
            (isRegisterOverlay && (
              <div>
                <div className="moreLinks">
                  <p className="moreAcc">
                    Already have an account?{" "}
                    <span>
                      <Link onClick={openLoginOverlay}>Sign in</Link>
                    </span>
                  </p>
                </div>
                <div className="forgotSection">
                  <p>
                    Forgot email or trouble signing in? <Link>Get help</Link>.
                  </p>
                  <p>
                    Click “Sign in” to agree to Medium’s{" "}
                    <Link>Terms of Service</Link> and acknowledge that <br />{" "}
                    Medium’s <Link>Privacy Policy</Link> applies to you.
                  </p>
                </div>
              </div>
            )) ||
            (isEmailSignInOverlay && (
              <div>
                <div className="emailSign">
                  <p>Sign into medium</p>
                  <Link to="/">Return Home</Link>
                </div>
              </div>
            )) ||
            (isEmailSignUpOverlay && (
              <div>
                <div className="emailSign">
                  <p>Sign up for medium</p>
                  <Link to="/">Return Home</Link>
                </div>
              </div>
            ))}
        </div>
      </div>
    </div>
  );
}
export default UserOverlay;
