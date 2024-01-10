import UserBlogCard from "./UserBlogCard";
import { Link } from "react-router-dom";
import img2 from "../../images/user.png";
import { FaMedium } from "react-icons/fa6";
import { TfiTwitterAlt } from "react-icons/tfi";

function UserBlog() {
  return (
    <div className="blog center-content userBlog">
      <div className="blog-container">
        <div className="blogContent">
          <UserBlogCard />
        </div>
      </div>

      <div className="fixed mobileFixed">
        <div className="BlogContent">
          <div className="blogContent-left">
            <div className="firstRow">
              <span>
                <img src={img2} alt="" />
              </span>
              <h5>Minnie Bredouw in Pinterest Design</h5>
            </div>
            <Link to="">
              <p>
                The science behind inspiration and how to design more of it into
                your life
              </p>
            </Link>
          </div>
        </div>
        <div className="BlogContent">
          <div className="blogContent-left">
            <div className="firstRow">
              <span>
                <img src={img2} alt="" />
              </span>
              <h5>Minnie Bredouw in Pinterest Design</h5>
            </div>
            <Link to="">
              <p>
                The science behind inspiration and how to design more of it into
                your life
              </p>
            </Link>
          </div>
        </div>
        <div className="BlogContent">
          <div className="blogContent-left">
            <div className="firstRow">
              <span>
                <img src={img2} alt="" />
              </span>
              <h5>Minnie Bredouw in Pinterest Design</h5>
            </div>
            <Link to="">
              <p>
                The science behind inspiration and how to design more of it into
                your life
              </p>
            </Link>
          </div>
        </div>
        <div className="fullList">
          <Link>See the full list</Link>
        </div>
        <div className="twitterSection">
          <div className="div">
            <FaMedium className="socialsIcon" /> <small>+</small>
            <TfiTwitterAlt className="socialsIcon" />
          </div>
          <p>Discover Medium writers you already follow on Twitter.</p>
          <Link className="twitter">
            <TfiTwitterAlt />
            Connect to Twitter
          </Link>
          <div className="later">
            <Link>Maybe Later</Link>
          </div>
        </div>
        <div className="fixed-content">
          <h5>Recommended Topics</h5>

          <div className="category-links">
            <Link>Programming</Link>
            <Link>Data Science</Link>
            <Link>Technology</Link>
            <Link>Self Improvement</Link>
            <Link>Writing</Link>
            <Link>Relationships</Link>
            <Link>Machine Learning</Link>
            <Link>Productivity</Link>
            <Link>Politics</Link>
          </div>
          <Link className="seeMore">See more topics</Link>
          <div className="contactUs">
            <Link>Help</Link> <Link>Status</Link> <Link>About</Link>
            <Link>Careers</Link> <Link></Link>
            <Link>Careers</Link> <Link>Blog</Link>
            <Link>Careers</Link> <Link>Privacy</Link>
            <Link>Careers</Link> <Link>Terms</Link>
            <Link>Text to speech</Link> <Link>Teams</Link>
          </div>
        </div>
      </div>
    </div>
  );
}
export default UserBlog;
