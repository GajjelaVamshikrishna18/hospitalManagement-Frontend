import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
//import axios from "../../api"; // Ensure this is your axios instance with token interceptor
import axios from "axios";
const LoginAdin = () => {
  const navigate = useNavigate();
 
  const [credentials, setCredentials] = useState({
    email: "",
    password: ""
  });
 
  const handleChange = (e) => {
setCredentials({ ...credentials, [e.target.name]: e.target.value });
  };
 
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
const res = await axios.post("http://localhost:8081/auth/loginadmin", credentials);
const token = res.data.data.token;
 
      if (token) {
        localStorage.setItem("token", token);
        alert("Login successful");
        navigate("/"); // You can change this to dashboard if needed
      } else {
        alert("Token not received from server");
      }
    } catch (err) {
      alert("Login failed: " + (err.response?.data?.message || err.message));
    }
  };
 
  return (
    <div style={{ padding: "2rem" }}>
      <h2>Admin Login</h2>
      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "1rem" }}>
          <input
            type="email"
            name="email"
            placeholder="Enter your email"
value={credentials.email}
            onChange={handleChange}
            required
          />
        </div>
        <div style={{ marginBottom: "1rem" }}>
          <input
            type="password"
            name="password"
            placeholder="Enter your password"
            value={credentials.password}
            onChange={handleChange}
            required
          />
        </div>
        <button type="submit">Login</button>
      </form>
    </div>
  );
};
 
export default LoginAdin;