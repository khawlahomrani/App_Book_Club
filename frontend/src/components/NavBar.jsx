import React, { useState } from "react";
import { Link } from "react-router-dom";
import "../styles/navbar.css";

export default function NavBar() {
  const [open, setOpen] = useState(false);

  return (
    <header className="navbar">
      <div className="navbar__logo">Logo</div>

      <div className={`navbar__links ${open ? "active" : ""}`}>
        
        <Link to="/">Home</Link>
        <Link to="/profile">Profile</Link>
        <Link to="/contacts">Contacts</Link>
        <Link to="/shop">Shop</Link>
      </div>

      <div className={`burger ${open ? "toggle" : ""}`} onClick={() => setOpen(!open)}></div>
    </header>
  );
}
