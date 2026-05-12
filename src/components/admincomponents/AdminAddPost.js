import AdminSidebar from "./AdminSidebar";
import { useState } from "react";
import "../../css/Admin.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { css } from "@emotion/css";
import { ClipLoader } from "react-spinners";
import Footer from "../Footer";
function AdminAddPost() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    title: "",
    body: "",
    first_name: "",
    last_name: "",
    category: "",
    image: null,
    author_img: null,
  });
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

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

  const handleFileChange = (e) => {
    const { name, files } = e.target;
    setFormData((prevFormData) => ({
      ...prevFormData,
      [name]: files[0],
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    if (
      !formData.title ||
      !formData.first_name ||
      !formData.last_name ||
      !formData.category ||
      !formData.body
    ) {
      alert("All Fields Required");
      setLoading(false);
    } else {
      // console.log("FormData content:");
      // for (let pair of formData.entries()) {
      //   console.log(pair[0] + ", " + pair[1]);
      // }

      try {
        const resp = await axios.post(
          "https://mediunbackend-1.onrender.com/api/posts/add/",
          formData,
          {
            headers: {
              "Content-Type": "multipart/form-data",
            },
          },
        );
        if (resp.data.status === 200) {
          setMessage("Post Created Successfully");
          const data = await resp.data.data;
          console.log(data);
          navigate("/dashboard");
        } else {
          setMessage(resp.data.message);
          console.log(resp.data.message);
        }
      } catch (error) {
        console.error("Error during Creation:", error);
      } finally {
        setLoading(false);
      }
    }
  };

  return (
    <div className="admin-dashboard">
      <div className="userSidebar">
        <AdminSidebar />
      </div>
      <div className="main-content">
        <header className="adminHeader">
          <h1>Create Posts</h1>
        </header>
        <form className="add-post-form" onSubmit={handleSubmit}>
          <input
            type="text"
            name="title"
            className="title-input"
            placeholder="Title"
            onChange={handleInputChange}
          />{" "}
          <input
            type="text"
            name="first_name"
            className="title-input"
            placeholder="Author First Name"
            onChange={handleInputChange}
            autoComplete="on"
          />{" "}
          <input
            type="text"
            name="last_name"
            className="title-input"
            placeholder="Author Last Name"
            onChange={handleInputChange}
          />{" "}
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
          <label htmlFor="author_img">
            Author Image:
            <input
              type="file"
              name="image"
              accept="image/*"
              multiple
              onChange={handleFileChange}
            />
          </label>
          <div className="custom-file-input">
            <input
              id="fileInput"
              type="file"
              name="image"
              accept="image/*"
              multiple
              onChange={handleFileChange}
            />
            <label htmlFor="fileInput">
              <span className="plus-icon">Post Image</span>
            </label>
          </div>
          <br />
          <button type="submit">
            {loading && (
              <ClipLoader
                css={override}
                size={20}
                color={"#ffffff"}
                loading={loading}
              />
            )}
            Submit
          </button>
          <label>{message && <p>{message}</p>}</label>
        </form>
        <Footer />
      </div>
      <div className="mobileadmin">
        <header className="mobileAdminHeader">
          <h1>Admin Dashboard</h1>
        </header>
        <div className="mobiledashbooard">
          <AdminSidebar />
          <div className="mobile-main-content">
            <header className="adminHeader">
              <h1>Create Posts</h1>
            </header>
            <form className="add-post-form" onSubmit={handleSubmit}>
              <h1>Create Posts</h1>
              <input
                type="text"
                name="title"
                className="title-input"
                placeholder="Title"
                onChange={handleInputChange}
              />{" "}
              <input
                type="text"
                name="first_name"
                className="title-input"
                placeholder="Author First Name"
                onChange={handleInputChange}
                autoComplete="on"
              />{" "}
              <input
                type="text"
                name="last_name"
                className="title-input"
                placeholder="Author Last Name"
                onChange={handleInputChange}
              />{" "}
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
              <label htmlFor="author_img">
                Author Image:
                <input
                  type="file"
                  name="image"
                  accept="image/*"
                  multiple
                  onChange={handleFileChange}
                />
              </label>
              <div className="custom-file-input">
                <input
                  id="fileInput"
                  type="file"
                  name="image"
                  accept="image/*"
                  multiple
                  onChange={handleFileChange}
                />
                <label htmlFor="fileInput">
                  <span className="plus-icon">Post Image</span>
                </label>
              </div>
              <br />
              <button type="submit">
                {loading && (
                  <ClipLoader
                    css={override}
                    size={20}
                    color={"#ffffff"}
                    loading={loading}
                  />
                )}
                Submit
              </button>
              <label>{message && <p>{message}</p>}</label>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}
export default AdminAddPost;
