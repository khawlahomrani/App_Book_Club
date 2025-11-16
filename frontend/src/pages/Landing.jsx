import React from "react";
import Navbar from "../components/NavBar";
import Home from "../components/Home";
import Footer from "../components/Footer";

export default function Landing() {
  return (
    <div className="landing">
      <Navbar />
      <Home />
      <Footer />
    </div>
  );
}