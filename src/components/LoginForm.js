import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function LoginForm() {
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
          "https://mediunbackend-1.onrender.com/api/users/login",
          formData,
        );
        if (response.data.status === 200) {
          alert("Login Successful");
          sessionStorage.setItem("user", JSON.stringify(response.data.data));
          navigate("/userhome");
        } else {
          console.log("User does not exist");
        }
      } catch (error) {
        console.error(error);
      }
    }
  };

  return (
    <div className="socialLinksEmail">
      <form onClick={(e) => e.stopPropagation()} onSubmit={handleSubmit}>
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
          <button type="submit">Login</button>
        </div>
      </form>
    </div>
  );
}

export default LoginForm;
