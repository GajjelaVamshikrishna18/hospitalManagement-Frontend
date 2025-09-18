import React, { useState } from "react";
import axios from "axios";
 
const RegisterAdmin = () => {
  const [user, setUser] = useState({ name: "", password: "",email:"" ,role:"" });
 
  const handleChange = (e) => {
setUser({ ...user, [e.target.name]: e.target.value });
  };
 
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
        await axios.post("http://localhost:8081/auth/admin", user);
        alert("User registered successfully");
    } catch (err) {
      alert("Registration failed: " + (err.response?.data?.message || err.message));
    }
  };
 
  return (
    <form onSubmit={handleSubmit}>
      <h2>Register</h2>
      <input name="name" type="text  "onChange={handleChange} value={user.name} placeholder="Username" />
      <input name="password" type="password" onChange={handleChange} value={user.password} placeholder="Password" />
      <input name="email" type="email" onChange={handleChange} value={user.email} placeholder="mail" />
      <input name="role" type="text" onChange={handleChange} value={user.role} placeholder="role" />

      <button type="submit">Register</button>
    </form>
  );
};
 
export default RegisterAdmin;