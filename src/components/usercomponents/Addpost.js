import UserNav from "./UserNav2";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { useState } from "react";
import { css } from "@emotion/css";
import { ClipLoader } from "react-spinners";
import Footer from "../Footer";
function Addpost() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    body: "",
    category: "",
    image: null,
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const user = JSON.parse(sessionStorage.getItem("user"));
  let author_img = user ? `http://localhost:4000${user.image}` : null;
  console.log(user.image);

  const override = css`
    display: block;
    margin: 0 auto;
    border-color: red;
  `;
  const handleInputChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleImageChange = (e) => {
    setFormData({
      ...formData,
      image: e.target.files[0],
    });
  };

  const handleFormSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    if (!formData.title || !formData.body || !formData.category) {
      setMessage("All Fields Required");
      setLoading(false);
    } else {
      const postData = new FormData();
      postData.append("title", formData.title);
      postData.append("body", formData.body);
      postData.append("category", formData.category);
      postData.append("image", formData.image);
      postData.append("first_name", user.first_name);
      postData.append("last_name", user.last_name);
      postData.append("author_img", author_img);

      try {
        const response = await axios.post(
          "http://localhost:4000/api/posts/",
          postData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          }
        );
        if (response.data.status === 200) {
          const data = await response.data.data;
          console.log(data);
          setMessage("Post created successfully");
          navigate("/userhome");
        } else {
          setMessage(response.data.message);
          console.log(response.data.message);
        }
      } catch (error) {
        console.error("Error submitting post:", error);
        console.log("Response data:", error.response.data); // Log the response data
        setMessage("Error submitting post. Please try again.");
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div>
      <UserNav handleFormSubmit={handleFormSubmit} />
      <form className="add-post-form">
        <input
          type="text"
          id="title"
          name="title"
          className="title-input"
          placeholder="Title"
          onChange={handleInputChange}
        />
        <input
          type="text"
          name="body"
          className="body-textarea"
          placeholder="Tell your story..."
          onChange={handleInputChange}
        />
        <input
          type="text"
          name="category"
          className="category-input"
          placeholder="Category"
          onChange={handleInputChange}
        />
        <div className="custom-file-input">
          <input
            type="file"
            name="image"
            accept="image/*"
            id="fileInput"
            onChange={handleImageChange}
          />
          <label htmlFor="fileInput">
            <span className="plus-icon">+</span>
          </label>
        </div>
        <label>
          {loading ? (
            <div className="spinner-container">
              <ClipLoader
                css={override}
                size={50}
                color={"#123abc"}
                loading={loading}
              />
            </div>
          ) : (
            ""
          )}
        </label>
        <label>{message && <p>{message}</p>}</label>
      </form>
      <Footer />
    </div>
  );
}
export default Addpost;
