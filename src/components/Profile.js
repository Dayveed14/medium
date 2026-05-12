import UserNav from "./usercomponents/UserNav";
import { Link } from "react-router-dom";
import { useEffect, useState } from "react";
import axios from "axios";
import { css } from "@emotion/css";
import { ClipLoader } from "react-spinners";
import { MdOutlineBookmarkAdd } from "react-icons/md";
import { HiDotsHorizontal } from "react-icons/hi";
function Profile() {
  const user = JSON.parse(sessionStorage.getItem("user"));
  const [userProfile, setUserProfile] = useState({});
  const [loading, setLoading] = useState(true);
  const [posts, setPosts] = useState([]);

  const override = css`
    display: block;
    margin: 0 auto;
    border-color: red;
  `;

  useEffect(() => {
    const fetchData = async () => {
      try {
        const userResult = await axios.get(
          `https://mediunbackend-1.onrender.com/api/users/${user._id}`,
        );
        setUserProfile(userResult.data.data);

        const postsResult = await axios.get(
          "https://mediunbackend-1.onrender.com/api/posts",
        );
        const allPosts = postsResult.data.data;

        // Filter posts based on user's first name and last name
        const filteredPosts = allPosts.filter(
          (post) =>
            post.first_name === userResult.data.data.first_name &&
            post.last_name === userResult.data.data.last_name,
        );

        setPosts(filteredPosts);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching data:", error);
        setLoading(false);
      }
    };

    fetchData();
  }, [user]);
  const formatDate = (createdAt) => {
    const options = { day: "numeric", month: "short" };
    return new Intl.DateTimeFormat("en-US", options).format(
      new Date(createdAt),
    );
  };
  const formatTime = (createdAt) => {
    try {
      const options = {
        hour: "numeric",
        minute: "2-digit",
        hour12: false,
      };
      const formattedTime = new Intl.DateTimeFormat("en-US", options).format(
        new Date(createdAt),
      );
      return formattedTime.toLowerCase();
    } catch (error) {
      return "Invalid Time";
    }
  };
  return (
    <div>
      <UserNav />
      {loading ? (
        <ClipLoader
          color="#36D7B7"
          loading={loading}
          css={override}
          size={150}
        />
      ) : (
        <div className="profileBody blog center-content userBlog">
          <div className="profileBody-left blog-container">
            <h1>{`${userProfile.first_name} ${userProfile.last_name}`}</h1>
            {posts.map((post) => (
              <Link
                to={`/singlepost/${post._id}`}
                key={post._id}
                className="singleBlogs">
                <div className="blogContent-left">
                  <div className="firstRow">
                    <span>
                      {/* <img src={post.author_img} alt="" /> */}
                      <img
                        src={`https://mediunbackend-1.onrender.com${post.author_img}`}
                        alt=""
                      />
                    </span>
                    <h5>{`${post.first_name} ${post.last_name}`}</h5>
                    <p>{formatDate(post.createdAt)}</p>
                    <span className="member">Member Only</span>
                  </div>
                  <Link to={`/singlepost/${post._id}`}>{post.title}</Link>
                  <p className="limited-lines">{post.body}</p>
                  <div className="bottomRow userPost">
                    <div className="bottomleft">
                      <Link className="category">{post.category}</Link>
                      <h6>{formatTime(post.createdAt)}</h6>
                    </div>
                    <div className="icons">
                      <MdOutlineBookmarkAdd />
                      <HiDotsHorizontal />
                    </div>
                  </div>
                </div>
                <div className="blogContent-right">
                  <img
                    src={`https://mediunbackend-1.onrender.com${post.image}`}
                    alt=""
                  />
                </div>
              </Link>
            ))}
          </div>
          <div className="profileBody-right fixed">
            <div className=" fixed-content">
              <img
                src={`https://mediunbackend-1.onrender.com${userProfile.image}`}
                alt=""
              />
              <h5>{`${userProfile.first_name} ${userProfile.last_name}`}</h5>
              <p>{userProfile.summary}</p>
              <Link className="seeMore" to={`/editprofile/${user._id}`}>
                Edit Profile
              </Link>
            </div>
          </div>
          {/* Display other user information here */}
        </div>
      )}
    </div>
  );
}

export default Profile;
