import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import "../styles/login.css";
import axios from "axios";

export default function LoginSignup() {
  const navigate = useNavigate();
  const [isRightPanelActive, setIsRightPanelActive] = useState(false);

  // LOGIN states
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // SIGNUP states
  const [signName, setSignName] = useState("");
  const [signEmail, setSignEmail] = useState("");
  const [signPassword, setSignPassword] = useState("");
  const [signBirth, setSignBirth] = useState("");
  const [signPhone, setSignPhone] = useState("");

  // 🔵 LOGIN
  const handleLogin = async (e) => {
    e.preventDefault();
    try {
      const res = await axios.post("http://localhost:5000/api/auth/login", {
        email: loginEmail,
        password: loginPassword,
      });

      const { token, user } = res.data;

      // Stocker dans localStorage
      localStorage.setItem("token", token);
      localStorage.setItem("role", user.role);

      //alert("Connexion réussie !");

      // Redirection selon le role
      if (user.role === "admin") navigate("/admin-dashboard");
      else navigate("/user-dashboard");
    } catch (err) {
      console.log(err.response?.data || err.message);
      alert("Email ou mot de passe incorrect !");
    }
  };

  // 🟢 INSCRIPTION
  const handleSignup = async(e) => {
    e.preventDefault();
  try {
      const res = await axios.post("http://localhost:5000/api/auth/signup", {
        name: signName,
        email: signEmail,
        password: signPassword,
        birth: signBirth,
        phone: signPhone
      });

      alert("Compte créé avec succès !");
      setIsRightPanelActive(false); // revenir vers login

      // Optionnel : remplir automatiquement le login
      setLoginEmail(signEmail);
      setLoginPassword(signPassword);

    } catch (err) {
      console.log(err.response?.data || err.message);
      alert("Erreur lors de l'inscription : " + (err.response?.data?.message || err.message));
  }
  };

  return (
    <div>
      <h2>Formulaire de Connexion / Inscription</h2>

      <div
        className={`container ${isRightPanelActive ? "right-panel-active" : ""}`}
        id="container"
      >

        {/* ---------------- SIGN UP ---------------- */}
        <div className="form-container sign-up-container">
          <form onSubmit={handleSignup}>
            <h1>Créer un compte</h1>
            <span>Utilisez votre email pour vous inscrire</span>

            <input
              type="text"
              placeholder="Nom complet"
              value={signName}
              onChange={(e) => setSignName(e.target.value)}
              required
            />

            <input
              type="email"
              placeholder="Email"
              value={signEmail}
              onChange={(e) => setSignEmail(e.target.value)}
              required
            />

            <input
              type="password"
              placeholder="Mot de passe"
              value={signPassword}
              onChange={(e) => setSignPassword(e.target.value)}
              required
            />

            <input
              type="date"
              placeholder="Date de naissance"
              value={signBirth}
              onChange={(e) => setSignBirth(e.target.value)}
              required
            />

            <input
              type="tel"
              placeholder="Téléphone"
              value={signPhone}
              onChange={(e) => setSignPhone(e.target.value)}
              pattern="^[0-9]{8}$"
              title="Numéro de téléphone (8 chiffres)"
              required
            />

            <button type="submit">S'inscrire</button>
          </form>
        </div>

        {/* ---------------- LOGIN ---------------- */}
        <div className="form-container sign-in-container">
          <form onSubmit={handleLogin}>
            <h1>Se connecter</h1>
            <span>Utilisez votre compte</span>

            <input
              type="email"
              placeholder="Email"
              value={loginEmail}
              onChange={(e) => setLoginEmail(e.target.value)}
              required
            />
            <input
              type="password"
              placeholder="Mot de passe"
              value={loginPassword}
              onChange={(e) => setLoginPassword(e.target.value)}
              required
            />

            <button type="submit">Connexion</button>
          </form>
        </div>

        {/* ---------------- SLIDER ---------------- */}
        <div className="overlay-container">
          <div className="overlay">
            <div className="overlay-panel overlay-left">
              <h1>Bon retour !</h1>
              <p>Connectez-vous avec vos informations personnelles</p>
              <button
                className="ghost"
                id="signIn"
                onClick={() => setIsRightPanelActive(false)}
              >
                Connexion
              </button>
            </div>

            <div className="overlay-panel overlay-right">
              <h1>Bienvenue !</h1>
              <p>Inscrivez-vous pour commencer votre aventure avec nous</p>
              <button
                className="ghost"
                id="signUp"
                onClick={() => setIsRightPanelActive(true)}
              >
                S'inscrire
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
