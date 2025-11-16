
import React from "react";
import { useNavigate } from "react-router-dom";
import illustration from "../assets/illustration.png";
import "../styles/home.css";

export default function Home() {
  const navigate = useNavigate();

  return (
    <section className="home">
      <div className="home__container">
        {/* Texte et Boutons */}
        <div className="home__content">
          <p className="home__kicker">The Book Club</p>
          <h1 className="home__title">
            Rejoignez <br /> notre aventure !
          </h1>
          <p className="home__subtitle">
            Chaque livre ouvre une porte vers un nouveau monde.
            Avec BookClub, laissez-vous emporter par les mots, échangez vos
            découvertes et écrivez ensemble la prochaine page de votre
            aventure littéraire.
          </p>
          <div className="home__buttons">
            <button
              className="home__button"
              onClick={() => navigate("/signup")}
            >
              Sign Up
            </button>
            <button
              className="home__button home__button--secondary"
              onClick={() => navigate("/login")}
            >
              Sign In
            </button>
          </div>
        </div>

        {/* Image */}
        <div className="home__image-container">
          <img src={illustration} alt="Book Illustration" />
        </div>
      </div>
    </section>
  );
}
