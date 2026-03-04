import { useState } from "react";
import { useNavigate } from "react-router-dom";

const BASE_URL = import.meta.env.VITE_BASE_URL;

const Login = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: "",
    password: "",
  });
  const [errorMessage, setErrorMessage] = useState("");

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const response = await fetch(`${BASE_URL}/api/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      const data = await response.json();
      if (data.success == true) {
        const { username } = data;
        localStorage.setItem("o-username", username);
        navigate("/welcome");
      } else {
        setErrorMessage(data.message);
      }
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div className="container">
      <div className="loginContainer">
        <h1 className="loginHeading">Login to Account</h1>
        {errorMessage != "" && <div className="loginError">{errorMessage}</div>}
        <form onSubmit={handleLogin} className="loginForm">
          <div className="usernameField">
            <label htmlFor="username" className="usernameLabel">
              Username
            </label>
            <input
              type="text"
              name="username"
              id="username"
              value={formData.username}
              onChange={handleChange}
              placeholder="Enter username"
              className="usernameInput"
            />
          </div>

          <div className="passwordField">
            <label htmlFor="password" className="passwordLabel">
              Password
            </label>
            <input
              type="password"
              name="password"
              id="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter password"
              className="passwordInput"
            />
          </div>

          <button type="submit" className="loginBtn">
            Login
          </button>
        </form>
      </div>
    </div>
  );
};

export default Login;
