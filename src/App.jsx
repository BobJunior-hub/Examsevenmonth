import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Home from "./components/pages/Home.jsx";        
import ProductDetail from "./components/pages/ProductDetail.jsx";
import FavoritesPage from "./components/pages/shared/FavoritesPage.jsx";
import Navbar from "./components/Navbar.jsx";

export default function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/product/:id" element={<ProductDetail />} />
        <Route path="/favorites" element={<FavoritesPage />} /> 
      </Routes>
    </Router>
  );
}
