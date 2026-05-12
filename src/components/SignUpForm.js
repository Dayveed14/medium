import { useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

const SignUpForm = () => {
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    email: "",
    password: "",
    summary: "",
    image: null,
  });
  const navigate = useNavigate();
  const [file, setFile] = useState(null);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
  };

  const handleFileChange = (e) => {
    setFile(e.target.files[0]);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const formDataWithFile = new FormData();
    formDataWithFile.append("image", file);
    Object.entries(formData).forEach(([key, value]) => {
      formDataWithFile.append(key, value);
    });

    if (
      !formData.first_name ||
      !formData.last_name ||
      !formData.email ||
      !formData.summary ||
      !formData.password
    ) {
      alert("All Fields Required");
    } else {
      try {
        const resp = await axios.post(
          "https://mediunbackend-1.onrender.com/api/users/register",
          formDataWithFile,
        );
        if (resp.data.status === 200) {
          alert("User Registered Successfully");
          const data = await resp.data.data;
          console.log(data);
          navigate("/");
        } else {
          alert(resp.data.message);
          console.log(resp.data.message);
        }
      } catch (error) {
        console.error("Error during registration:", error);
      }
    }
  };

  return (
    <div className="socialLinksEmail">
      <form onClick={(e) => e.stopPropagation()} onSubmit={handleSubmit}>
        <div className="form-group">
          <label>
            First Name:
            <input type="text" name="first_name" onChange={handleInputChange} />
          </label>
        </div>
        <div className="form-group">
          <label>
            Last Name:
            <input type="text" name="last_name" onChange={handleInputChange} />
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
            <input type="text" name="summary" onChange={handleInputChange} />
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
          <button type="submit">Sign Up</button>
        </div>
      </form>
    </div>
  );
};

export default SignUpForm;
