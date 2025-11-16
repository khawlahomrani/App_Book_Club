import React from "react";
import "../styles/ProfileModal.css";

export default function ProfileModal({ user, onClose }) {
  return (
    <div className="modal-overlay">
      <div className="modal-box">
        <h2>Mon Profil</h2>

        <div className="profile-info">
          <p><strong>Nom :</strong> {user.name}</p>
          <p><strong>Email :</strong> {user.email}</p>
        </div>

        <button className="close-btn" onClick={onClose}>
          Fermer
        </button>
      </div>
    </div>
  );
}
