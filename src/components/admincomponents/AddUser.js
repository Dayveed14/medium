import AdminSidebar from "./AdminSidebar";
import { useState } from "react";
import "../../css/Admin.css";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { css } from "@emotion/css";
import { ClipLoader } from "react-spinners";
import Footer from "../Footer";
function AddUser() {
  const navigate = useNavigate();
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
      !formData.role ||
      !formData.summary ||
      !formData.password
    ) {
      alert("All Fields Required");
    } else {
      try {
        const resp = await axios.post(
          "https://mediunbackend-1.onrender.com/api/users/",
          formDataWithFile,
        );
        if (resp.data.status === 200) {
          setMessage("User Created Successfully");
          const data = await resp.data.data;
          console.log(data);
          navigate("/dashboard");
        } else {
          setMessage(resp.data.message);
          console.log(resp.data.message);
        }
      } catch (error) {
        console.error("Error Creating User", error);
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
          <h1>Create Users</h1>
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
                />
              </label>
            </div>
            <div className="form-group">
              <label>
                Last Name:
                <input
                  type="text"
                  name="last_name"
                  onChange={handleInputChange}
                />
              </label>
            </div>
            <div className="form-group">
              <label>
                Email:
                <input type="email" name="email" onChange={handleInputChange} />
              </label>
            </div>
            <div className="form-group">
              <label>
                Summary:
                <input
                  type="text"
                  name="summary"
                  onChange={handleInputChange}
                />
              </label>
            </div>
            <div className="form-group">
              <label>
                Role:
                <input type="text" name="role" onChange={handleInputChange} />
              </label>
            </div>
            <div className="form-group">
              <label>
                Password:
                <input
                  type="password"
                  name="password"
                  onChange={handleInputChange}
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
              <h1>Create Users</h1>
            </header>
            <div className="socialLinksEmail">
              <form
                onClick={(e) => e.stopPropagation()}
                onSubmit={handleSubmit}>
                <h3>Create User</h3>
                <div className="form-group">
                  <label>
                    First Name:
                    <input
                      type="text"
                      name="first_name"
                      onChange={handleInputChange}
                    />
                  </label>
                </div>
                <div className="form-group">
                  <label>
                    Last Name:
                    <input
                      type="text"
                      name="last_name"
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
export default AddUser;
