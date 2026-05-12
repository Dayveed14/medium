import { Link } from "react-router-dom";
import axios from "axios";
import { useEffect, useState } from "react";
import { css } from "@emotion/css";
import { ClipLoader } from "react-spinners";
function TrendingCard() {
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

        // Shuffle the array of posts
        const shuffledPosts = shuffleArray(data);

        // Select the first 6 posts
        const selectedPosts = shuffledPosts.slice(0, 6);

        setPosts(selectedPosts);
        setLoading(false);
      } catch (error) {
        console.error("Error fetching posts:", error);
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

    getPosts();
  }, []);
  const formatDate = (createdAt) => {
    const options = { day: "numeric", month: "long" };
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
    <div className="trendContainer">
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
        posts.map((post, index) => (
          <div className="trendContent" key={post._id}>
            <Link to={`/singlepost/${post._id}`} className="trends">
              <div className="trendContent-left">
                <h1>{(index + 1).toString().padStart(2, "0")}</h1>
              </div>
              <div className="trendContent-Right">
                <div className="firstRow">
                  {/* <img src={post.author_img} alt="" /> */}
                  <img
                    src={`https://mediunbackend-1.onrender.com${post.author_img}`}
                    alt=""
                  />
                  <h5>{`${post.first_name} ${post.last_name}`}</h5>
                </div>
                <Link to={`/singlepost/${post._id}`} className="trendTitle">
                  {post.title}
                </Link>
                <div className="bottomRow">
                  <p>{formatDate(post.createdAt)}</p>
                  <h6>{formatTime(post.createdAt)}</h6>
                </div>
              </div>
            </Link>
          </div>
        ))
      ) : (
        <p>No posts found.</p>
      )}
    </div>
  );
}
export default TrendingCard;
