import AdminSidebar from "./AdminSidebar";
import { useState, useEffect } from "react";
import "../../css/Admin.css";
import axios from "axios";
import { useNavigate, useParams } from "react-router-dom";
import { css } from "@emotion/css";
import { ClipLoader } from "react-spinners";
import Footer from "../Footer";

function EditUsers() {
  const { userId } = useParams();
  const [user, setUser] = useState({});
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");
  const [file, setFile] = useState(null);

  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    image: null,
    role: "",
    summary: "",
    password: "",
  });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const result = await axios.get(
          `http://localhost:4000/api/users/${userId}`
        );
        const data = await result.data.data;
        setUser(data);

        // Update formData based on fetched data
        setFormData({
          first_name: data.first_name,
          last_name: data.last_name,
          email: data.email,
          image: null,
          role: data.role,
          summary: data.summary,
          password: data.password,
        });

        console.log(result);
      } catch (error) {
        console.error("Error fetching data:", error.message);
      }
    };
    fetchData();
  }, [userId]);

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
    setFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);

    const formDataWithFile = new FormData();
    formDataWithFile.append("image", file);
    Object.entries(formData).forEach(([key, value]) => {
      formDataWithFile.append(key, value);
    });

    if (
      !formData.first_name ||
      !formData.last_name ||
      !formData.email ||
      !formData.password ||
      !formData.summary ||
      !formData.role
    ) {
      setMessage("All Fields Required");
      setLoading(false);
    } else {
      try {
        const response = await axios.put(
          `http://localhost:4000/api/users/${userId}`,
          formDataWithFile
        );
        if (response.data.status === 200) {
          const data = await response.data;
          console.log(data);
          setMessage("User Updated successfully");
          navigate("/dashboard");
        } else {
          setMessage(response.data.message);
          console.log(response.data.message);
          navigate("/dashboard");
        }
      } catch (error) {
        console.error("Error Updating User:", error);
        console.log("Response data:", error.response.data);
        setMessage("Error submitting Form. Please try again.");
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
          <h1>Edit User</h1>
        </header>
        <div className="socialLinksEmail">
          <form onClick={(e) => e.stopPropagation()} onSubmit={handleSubmit}>
            <div className="form-group">
              <label>
                First Name:
                <input
                  type="text"
                  name="first_name"
                  onChange={handleInputChange}
                  value={formData.first_name}
                />
              </label>
            </div>
            <div className="form-group">
              <label>
                Last Name:
                <input
                  type="text"
                  name="last_name"
                  value={formData.last_name}
                  onChange={handleInputChange}
                />
              </label>
            </div>
            <div className="form-group">
              <label>
                Email:
                <input
                  type="email"
                  name="email"
                  onChange={handleInputChange}
                  value={formData.email}
                />
              </label>
            </div>
            <div className="form-group">
              <label>
                Summary:
                <input
                  type="text"
                  name="summary"
                  onChange={handleInputChange}
                  value={formData.summary}
                />
              </label>
            </div>
            <div className="form-group">
              <label>
                Role:
                <input
                  type="text"
                  name="role"
                  onChange={handleInputChange}
                  value={formData.role}
                />
              </label>
            </div>
            <div className="form-group">
              <label>
                Password:
                <input
                  type="password"
                  name="password"
                  onChange={handleInputChange}
                  value={formData.password}
                />
              </label>
            </div>
            <div className="form-group">
              <label>
                Image:
                <input type="file" name="image" onChange={handleFileChange} />
              </label>
            </div>
            <div className="form-group">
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
            </div>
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
              <h1>Edit User</h1>
            </header>
            <div className="socialLinksEmail">
              <form
                onClick={(e) => e.stopPropagation()}
                onSubmit={handleSubmit}
              >
                <h3>Edit Users</h3>

                <div className="form-group">
                  <label>
                    First Name:
                    <input
                      type="text"
                      name="first_name"
                      onChange={handleInputChange}
                      value={formData.first_name}
                    />
                  </label>
                </div>
                <div className="form-group">
                  <label>
                    Last Name:
                    <input
                      type="text"
                      name="last_name"
                      value={formData.last_name}
                      onChange={handleInputChange}
                    />
                  </label>
                </div>
                <div className="form-group">
                  <label>
                    Email:
                    <input
                      type="email"
                      name="email"
                      onChange={handleInputChange}
                      value={formData.email}
                    />
                  </label>
                </div>
                <div className="form-group">
                  <label>
                    Summary:
                    <input
                      type="text"
                      name="summary"
                      onChange={handleInputChange}
                      value={formData.summary}
                    />
                  </label>
                </div>
                <div className="form-group">
                  <label>
                    Role:
                    <input
                      type="text"
                      name="role"
                      onChange={handleInputChange}
                      value={formData.role}
                    />
                  </label>
                </div>
                <div className="form-group">
                  <label>
                    Password:
                    <input
                      type="password"
                      name="password"
                      onChange={handleInputChange}
                      value={formData.password}
                    />
                  </label>
                </div>
                <div className="form-group">
                  <label>
                    Image:
                    <input
                      type="file"
                      name="image"
                      onChange={handleFileChange}
                    />
                  </label>
                </div>
                <div className="form-group">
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
                </div>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default EditUsers;
