import React, { useState, useEffect } from 'react';
import ProfileModal from './ProfileModal';
import "../styles/ProfileModal.css";
import "../styles/styles.css";
import axios from 'axios';

export default function Header({ user, setUser }) {
  const [openProfile, setOpenProfile] = useState(false);

  // Charger le profil si token existe
  useEffect(() => {
    const fetchProfile = async () => {
      const token = localStorage.getItem("token");
      if (!token) return;

      try {
        const res = await axios.get("http://localhost:5000/api/auth/profile", {
          headers: { Authorization: `Bearer ${token}` }
        });
        setUser({ ...res.data, logged: true });
      } catch (err) {
        console.error("Erreur lors du chargement du profil", err);
      }
    };

    fetchProfile();
  }, [setUser]);

  const logout = () => {
    localStorage.removeItem("token");
    setUser({ name: '', logged: false });
    window.location.href = "/"; // redirection Home
  };

  return (
    <header className="header">
      <div className="brand">
        <h2>Book Club</h2>
      </div>

      <div className="header-center">
        <div className="search-placeholder">🔍 Rechercher un livre</div>
      </div>

      <div className="header-right">
        <button className="icon-btn" onClick={() => setOpenProfile(true)}>❤️ Favoris</button>

        <div className="user" onClick={() => setOpenProfile(true)}>
          <div className="avatar">{(user.name || 'U').slice(0, 1)}</div>
          <span>{user.name || 'Invité'}</span>
        </div>

        <button className="link" onClick={logout}>Déconnexion</button>
      </div>
      {/* Modal visible si openProfile = true */}
      {openProfile && (
        <ProfileModal 
          user={user} 
          onClose={() => setOpenProfile(false)} 
          setUser={setUser} 
        />
      )}
    </header>
  );
}
