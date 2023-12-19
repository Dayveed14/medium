import { Link } from "react-router-dom";
function Footer() {
  return (
    <div className="center-content footerLinks">
      <ul>
        <li>
          <Link>Help </Link>
        </li>
        <li>
          <Link>Status</Link>
        </li>
        <li>
          <Link>About</Link>
        </li>
        <li>
          <Link>Careers</Link>
        </li>
        <li>
          <Link>Blog</Link>
        </li>
        <li>
          <Link>Privacy</Link>
        </li>
        <li>
          <Link>Terms</Link>
        </li>
        <li>
          <Link>Text to speech</Link>
        </li>
        <li>
          <Link>Teams</Link>
        </li>
      </ul>
    </div>
  );
}
export default Footer;
