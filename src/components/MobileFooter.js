import img1 from "../images/applestore.png";
import img2 from "../images/playstore.png";
import img3 from "../images/mediumlogowhite.png";
import { Link } from "react-router-dom";

function MobileFooter() {
  return (
    <div className="mobilefooter">
      <div className="footerimg">
        <img src={img3} alt="" />
      </div>
      <div className="mobilefooterLinks">
        <Link>About</Link>
        <Link>Help</Link>
        <Link>Terms</Link>
        <Link>Privacy</Link>
      </div>
      <hr />
      <p>Get the medium app</p>
      <div className="storeImg">
        <img src={img1} alt="" />
        <img src={img2} alt="" />
      </div>
    </div>
  );
}
export default MobileFooter;
