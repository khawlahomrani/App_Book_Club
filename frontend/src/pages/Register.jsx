import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import "../styles/register.css"; 

export default function Register() {
  const navigate = useNavigate();

  // 🔹 States pour l'inscription
  const [nom, setNom] = useState("");
  const [prenom, setPrenom] = useState("");
  const [emailRegister, setEmailRegister] = useState("");
  const [tel, setTel] = useState("");
  const [jour, setJour] = useState("");
  const [mois, setMois] = useState("");
  const [annee, setAnnee] = useState("");
  const [passwordRegister, setPasswordRegister] = useState("");
  const [confirmRegister, setConfirmRegister] = useState("");

  // 🔹 Options pour la date de naissance
  const jours = Array.from({ length: 31 }, (_, i) => (i + 1).toString());
  const moisListe = [
    "jan", "fév", "mar", "avr", "mai", "jun",
    "jul", "aoû", "sep", "oct", "nov", "déc"
  ];
  const annees = Array.from({ length: 126 }, (_, i) => (2025 - i).toString());

  // 🔹 Soumettre l'inscription
  const handleSubmit = async (e) => {
    e.preventDefault();

    // Vérification Nom / Prénom
    if (!nom || !prenom) {
      alert("Veuillez remplir le Nom et le Prénom !");
      return;
    }

    // Vérification mots de passe
    if (passwordRegister !== confirmRegister) {
      alert("Les mots de passe ne correspondent pas !");
      return;
    }

    // Construire l'objet à envoyer
    const newUser = {
      name: `${nom.trim()} ${prenom.trim()}`, // trim pour éviter les espaces inutiles
      email: emailRegister.trim(),
      tel: tel.trim(),
      birthDate: `${jour}-${mois}-${annee}`,
      password: passwordRegister,
    };

    console.log("Envoi inscription :", newUser); // Pour debug

    try {
      const res = await axios.post("http://localhost:5000/api/auth/signup", newUser);

      alert(res.data.message || "Inscription réussie !");
      
      // Reset form
      setNom("");
      setPrenom("");
      setEmailRegister("");
      setTel("");
      setJour("");
      setMois("");
      setAnnee("");
      setPasswordRegister("");
      setConfirmRegister("");

      // Rediriger vers login
      navigate("/login");
    } catch (err) {
      console.error(err.response?.data || err.message);
      alert(err.response?.data?.message || "Erreur lors de l'inscription !");
    }
  };

  return (
    <div className="auth-container">
      <h2>Créer un compte</h2>
      <p>C'est simple et rapide</p>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          placeholder="Nom"
          value={nom}
          onChange={(e) => setNom(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Prénom"
          value={prenom}
          onChange={(e) => setPrenom(e.target.value)}
          required
        />
        <input
          type="email"
          placeholder="Adresse e-mail"
          value={emailRegister}
          onChange={(e) => setEmailRegister(e.target.value)}
          required
        />
        <input
          type="tel"
          placeholder="Numéro de téléphone"
          value={tel}
          onChange={(e) => setTel(e.target.value)}
          required
        />

        <div className="date-naissance-container">
          <select value={jour} onChange={(e) => setJour(e.target.value)} required>
            <option value="">Jour</option>
            {jours.map((j) => <option key={j} value={j}>{j}</option>)}
          </select>

          <select value={mois} onChange={(e) => setMois(e.target.value)} required>
            <option value="">Mois</option>
            {moisListe.map((m) => <option key={m} value={m}>{m}</option>)}
          </select>

          <select value={annee} onChange={(e) => setAnnee(e.target.value)} required>
            <option value="">Année</option>
            {annees.map((a) => <option key={a} value={a}>{a}</option>)}
          </select>
        </div>

        <input
          type="password"
          placeholder="Mot de passe"
          value={passwordRegister}
          onChange={(e) => setPasswordRegister(e.target.value)}
          required
        />
        <input
          type="password"
          placeholder="Confirmer le mot de passe"
          value={confirmRegister}
          onChange={(e) => setConfirmRegister(e.target.value)}
          required
        />

        <button type="submit">S’inscrire</button>

        <p>
          Déjà inscrit ?{" "}
          <span
            style={{ color: "blue", cursor: "pointer" }}
            onClick={() => navigate("/login")}
          >
            Se connecter
          </span>
        </p>
      </form>
    </div>
  );
}
