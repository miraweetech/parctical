import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function Navbar(){
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  function logout(){
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  }

  return (
    <nav style={{ padding: 12, borderBottom: "1px solid #ddd" }}>
      <Link to="/">Home</Link>
      {" | "}
      {token ? <button onClick={logout}>Logout</button> : <>
        <Link to="/login">Login</Link>
        {" | "}
        <Link to="/register">Register</Link>
      </>}
    </nav>
  );
}
