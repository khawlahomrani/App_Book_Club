import React from "react";
import { useNavigate } from "react-router-dom"; // ⬅️ très important
import "../styles/NavbarAdmin.css";

export default function NavbarAdmin({ setActiveSection }) {
  const navigate = useNavigate(); // ⬅️ pour redirection

  const handleLogout = () => {
    localStorage.removeItem("token"); // supprime le token si tu l'utilises
    
    navigate("/"); // ⬅️ redirection vers Home
  };

  return (
    <nav className="navbar-admin">
      <h1 className="navbar-title">📚Club Books-Admin</h1>

      <div className="navbar-buttons">
        <button onClick={() => setActiveSection("users")}>
          Gestion des Comptes
        </button>
        <button onClick={() => setActiveSection("books")}>
          Gestion des Livres
        </button>
        <button className="logout-btn" onClick={handleLogout}>
          Déconnexion
        </button>
      </div>
    </nav>
  );
}
