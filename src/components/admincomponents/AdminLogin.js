import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import Footer from "../Footer";

function AdminLogin() {
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const navigate = useNavigate();

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!formData.email || !formData.password) {
      alert("All Fields Required");
    } else {
      try {
        const response = await axios.post(
          "https://mediunbackend-1.onrender.com/api/users/adminlogin",
          formData,
        );
        if (response.data.status === 200) {
          alert("Login Successful");
          console.log(response.data.data);
          sessionStorage.setItem("user", JSON.stringify(response.data.data));
          navigate("/dashboard");
        } else {
          alert(response.data.message);
          console.log(response.data.message);
        }
      } catch (error) {
        console.error(error);
      }
    }
  };

  return (
    <div>
      <div className="socialLinksEmail">
        <form onClick={(e) => e.stopPropagation()} onSubmit={handleSubmit}>
          <h1>Admin Sign In</h1>
          <div className="form-group">
            <label>
              Email:
              <input type="email" name="email" onChange={handleInputChange} />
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
            <button type="submit">Sign In</button>
          </div>
        </form>
      </div>
      <Footer />
    </div>
  );
}
export default AdminLogin;
