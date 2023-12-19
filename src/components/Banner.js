import { Link } from "react-router-dom";
import anime from "../images/medium2.png";

function Banner() {
  return (
    <div className="banner">
      <div className="banner-main center-content">
        <div className="banner-left">
          <h1>Stay curious.</h1>
          <h3>
            Discover stories, thinking, and expertise from writers on any topic.
          </h3>
          <Link className="banner-btn">Start Reading</Link>
        </div>
        <div className="banner-right">
          <img src={anime} alt="" />
        </div>
      </div>
    </div>
  );
}
export default Banner;
