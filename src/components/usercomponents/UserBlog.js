import UserBlogCard from "./UserBlogCard";
import { Link } from "react-router-dom";
import img2 from "../../images/user.png";
import { FaMedium } from "react-icons/fa6";
import { TfiTwitterAlt } from "react-icons/tfi";
import axios from "axios";
import { useEffect, useState } from "react";
import { css } from "@emotion/css";
import { ClipLoader } from "react-spinners";

function UserBlog() {
  const [followers, setFollowers] = useState([]);
  const [loading, setLoading] = useState(true);

  const override = css`
    display: block;
    margin: 0 auto;
    border-color: red;
  `;

  useEffect(() => {
    const getFollowers = async () => {
      try {
        const result = await axios.get(
          "https://mediunbackend-1.onrender.com/api/users",
        );
        const data = result.data.data;
        // Shuffle the array of posts
        const shuffledFollowers = shuffleArray(data);

        // Select the first 6 posts
        const selectedFollowers = shuffledFollowers.slice(0, 3);

        setFollowers(selectedFollowers);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching users:", error);
        setLoading(false);
      }
    };
    const shuffleArray = (array) => {
      const shuffledArray = [...array];
      for (let i = shuffledArray.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffledArray[i], shuffledArray[j]] = [
          shuffledArray[j],
          shuffledArray[i],
        ];
      }
      return shuffledArray;
    };

    getFollowers();
  }, []);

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
            <h5 className="staffPick">Staff Picks</h5>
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
          <div className="follow">
            <h5>Who to follow</h5>

            {loading ? (
              <div className="spinner-container">
                <ClipLoader
                  css={override}
                  size={50}
                  color={"#123abc"}
                  loading={loading}
                />
              </div>
            ) : followers.length ? (
              followers.map((follower) => (
                <div className="followers">
                  <div className="followersLeft">
                    <img
                      src={`https://mediunbackend-1.onrender.com${follower.image}`}
                      alt=""
                    />
                  </div>
                  <div className="followersRight">
                    <div className="follower">
                      <h1>{`${follower.first_name} ${follower.last_name}`}</h1>
                      <p className="limited-lines">{follower.summary}</p>
                    </div>
                    <div className="followBtn">
                      <button>Follow</button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <p>No Followers found.</p>
            )}
          </div>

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
