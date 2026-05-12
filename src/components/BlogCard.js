import { Link } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";
import { css } from "@emotion/css";
import { ClipLoader } from "react-spinners";

function BlogCard() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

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
        minute: "numeric",
        hour12: true,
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
            className="post-link">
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
              </div>
              <Link to={`/singlepost/${post._id}`}>{post.title}</Link>
              <p className="limited-lines">{post.body}</p>
              <div className="bottomRow">
                <p>{formatDate(post.createdAt)}</p>
                <h6>{formatTime(post.createdAt)}</h6>
                <Link className="category">{post.category}</Link>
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
export default BlogCard;
