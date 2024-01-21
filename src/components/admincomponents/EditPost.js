import AdminSidebar from "./AdminSidebar";
import { useState, useEffect } from "react";
import "../../css/Admin.css";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { css } from "@emotion/css";
import { ClipLoader } from "react-spinners";
import Footer from "../Footer";
function EditPost() {
  const { postId } = useParams();
  const [post, setPost] = useState({});
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const [formData, setFormData] = useState({
    title: "",
    body: "",
    category: "",
    image: null,
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await axios.get(
          `http://localhost:4000/api/posts/${postId}`
        );
        const data = await result.data.data;
        setPost(data);

        // Update formData based on fetched data
        setFormData({
          title: data.title,
          body: data.body,
          category: data.category,
          image: null,
        });

        console.log(result);
      } catch (error) {
        console.error("Error fetching data:", error.message);
      }
    };
    fetchData();
  }, [postId]);

  const override = css`
    display: block;
    margin: 0 auto;
    border-color: red;
  `;

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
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
      try {
        const response = await axios.put(
          `http://localhost:4000/api/posts/${postId}`,
          postData
        );
        if (response.data.status === 200) {
          const data = await response.data;
          console.log(data);
          setMessage("Post Updated successfully");
          navigate("/dashboard");
        } else {
          setMessage(response.data.message);
          console.log(response.data.message);
          navigate("/dashboard");
        }
      } catch (error) {
        console.error("Error submitting post:", error);
        console.log("Response data:", error.response.data);
        setMessage("Error submitting post. Please try again.");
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
          <h1>Edit Post</h1>
        </header>
        <div className="socialLinksEmail">
          <form onSubmit={handleFormSubmit}>
            <div className="form-group">
              <label>
                Title
                <input
                  type="text"
                  name="title"
                  value={formData.title}
                  onChange={handleInputChange}
                />
              </label>
            </div>
            <div className="form-group">
              <label>
                Body
                <input
                  type="text"
                  name="body"
                  value={formData.body}
                  onChange={handleInputChange}
                />
              </label>
            </div>
            <div className="form-group">
              <label>
                Category
                <input
                  type="text"
                  name="category"
                  value={formData.category}
                  onChange={handleInputChange}
                />
              </label>
            </div>
            <div className="form-group">
              <label>
                Image
                <input
                  type="file"
                  name="image"
                  accept="image/*"
                  id="fileInput"
                  onChange={handleImageChange}
                />
              </label>
            </div>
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
              <h3>Edit Post</h3>
            </header>
            <div className="socialLinksEmail">
              <form onSubmit={handleFormSubmit}>
                <h3>Edit Post</h3>
                <div className="form-group">
                  <label>
                    Title
                    <input
                      type="text"
                      name="title"
                      value={formData.title}
                      onChange={handleInputChange}
                    />
                  </label>
                </div>
                <div className="form-group">
                  <label>
                    Body
                    <input
                      type="text"
                      name="body"
                      value={formData.body}
                      onChange={handleInputChange}
                    />
                  </label>
                </div>
                <div className="form-group">
                  <label>
                    Category
                    <input
                      type="text"
                      name="category"
                      value={formData.category}
                      onChange={handleInputChange}
                    />
                  </label>
                </div>
                <div className="form-group">
                  <label>
                    Image
                    <input
                      type="file"
                      name="image"
                      accept="image/*"
                      id="fileInput"
                      onChange={handleImageChange}
                    />
                  </label>
                </div>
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
    </div>
  );
}

export default EditPost;
