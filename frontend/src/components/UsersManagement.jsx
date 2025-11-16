import React, { useState, useEffect } from "react";
import axios from "axios";
import "../styles/UsersManagement.css";

export default function UsersManagement() {
  const [users, setUsers] = useState([]);
  const [newUser, setNewUser] = useState({ name: "", email: "", favorite: "" });
  const [showForm, setShowForm] = useState(false);

  const API_URL = "http://localhost:5000/api/users";

  // 🔹 Charger les utilisateurs au montage
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const token = localStorage.getItem("token"); // récupérer token
        const res = await axios.get(API_URL, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setUsers(res.data);
      } catch (err) {
        console.error("Erreur fetchUsers:", err);
      }
    };

    fetchUsers();
  }, []); // tableau vide → exécuté une seule fois au montage

  // 🔹 Ajouter un utilisateur
  const handleAddUser = async (e) => {
    e.preventDefault();
    if (!newUser.name || !newUser.email || newUser.favorite === "") return;

    try {
      const token = localStorage.getItem("token");
      await axios.post(
        API_URL,
        {
          name: newUser.name,
          email: newUser.email,
          favorite: parseInt(newUser.favorite, 10),
        },
        {
          headers: { Authorization: `Bearer ${token}` },
        }
      );
      setNewUser({ name: "", email: "", favorite: "" });
      setShowForm(false);
      // rafraîchir la liste
      const res = await axios.get(API_URL, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers(res.data);
    } catch (err) {
      console.error("Erreur handleAddUser:", err);
    }
  };

  // 🔹 Supprimer un utilisateur
  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem("token");
      await axios.delete(`${API_URL}/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      // rafraîchir la liste
      const res = await axios.get(API_URL, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setUsers(res.data);
    } catch (err) {
      console.error("Erreur handleDelete:", err);
    }
  };

  return (
    <div className="users-container full-page">
      <h2>👤 Gestion des Comptes</h2>

      <button className="add-button" onClick={() => setShowForm(!showForm)}>
        {showForm ? "Fermer" : "➕ Ajouter un compte"}
      </button>

      {showForm && (
        <form className="add-form" onSubmit={handleAddUser}>
          <input
            type="text"
            placeholder="Nom"
            value={newUser.name}
            onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
            required
          />
          <input
            type="email"
            placeholder="Email"
            value={newUser.email}
            onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
            required
          />
          <input
            type="number"
            placeholder="Nombre de favoris"
            value={newUser.favorite}
            onChange={(e) => setNewUser({ ...newUser, favorite: e.target.value })}
            required
          />
          <button type="submit">Ajouter</button>
        </form>
      )}

      <div className="table-wrapper">
        <table className="users-table">
          <thead>
            <tr>
              <th>Nom</th>
              <th>Email</th>
              <th>Favoris</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {users.map((user) => (
              <tr key={user._id}>
                <td>{user.name}</td>
                <td>{user.email}</td>
                <td>{user.favorite}</td>
                <td>
                  <button className="delete-btn" onClick={() => handleDelete(user._id)}>
                    Supprimer
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
