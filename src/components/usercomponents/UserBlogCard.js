import { Link } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";
import { MdOutlineBookmarkAdd } from "react-icons/md";
import { HiDotsHorizontal } from "react-icons/hi";
import { css } from "@emotion/css";
import { ClipLoader } from "react-spinners";

function UserBlogCard() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState(1);

  const handleTabClick = (tabNumber) => {
    setActiveTab(tabNumber);
  };
  const override = css`
    display: block;
    margin: 0 auto;
    border-color: red;
  `;

  useEffect(() => {
    const getPosts = async () => {
      try {
        const result = await axios.get(
          "https://mediunbackend-1.onrender.com/api/posts",
        );
        const data = result.data.data;
        setPosts(data);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching posts:", error);
        setLoading(false);
      }
    };

    getPosts();
  }, []);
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
    <div className="BlogContent">
      <div className="tab-buttons">
        <button
          className={activeTab === 1 ? "active" : ""}
          onClick={() => handleTabClick(1)}>
          Tab 1
        </button>
        <button
          className={activeTab === 2 ? "active" : ""}
          onClick={() => handleTabClick(2)}>
          Tab 2
        </button>
        <button
          className={activeTab === 3 ? "active" : ""}
          onClick={() => handleTabClick(3)}>
          Tab 3
        </button>
      </div>

      <div className="tab-content">
        {activeTab === 1 && <div>Content for Tab 1</div>}
        {activeTab === 2 && <div>Content for Tab 2</div>}
        {activeTab === 3 && <div>Content for Tab 3</div>}
      </div>
      {loading ? (
        <div className="spinner-container">
          <ClipLoader
            css={override}
            size={50}
            color={"#123abc"}
            loading={loading}
          />
        </div>
      ) : posts.length ? (
        posts.map((post) => (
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
        ))
      ) : (
        <p>No posts found.</p>
      )}
    </div>
  );
}

export default UserBlogCard;
