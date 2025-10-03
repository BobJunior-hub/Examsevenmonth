import myLogo from "./img/pic/Link.png";
import React, { useState, useContext } from "react";
import { Link, useNavigate, createSearchParams } from "react-router-dom";
import { IoPerson } from "react-icons/io5";
import { SlBasket } from "react-icons/sl";
import { ImSearch } from "react-icons/im";
import { CiHeart } from "react-icons/ci";
import { FavoritesContext } from "./pages/FavoritesContext";

export default function Navbar() {
  const [term, setTerm] = useState("");
  const navigate = useNavigate();
  const { favorites } = useContext(FavoritesContext);
  const handleSubmit = (e) => {
    e.preventDefault();
    sessionStorage.setItem("searchQuery", term.trim());
    navigate({
      pathname: "/",
      search: createSearchParams({ q: term.trim() || "" }).toString(),
    });
  };
  return (
    <header className="bg-white shadow-sm sticky top-0 z-40">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Link to="/" className="flex items-center gap-2">
            <span className="flex-shrink-0 font-bold text-xl rounded flex items-center">
              <img src={myLogo} alt="logo" className="h-8" />
            </span>
          </Link>
        </div>
        <form onSubmit={handleSubmit} className="flex-1 max-w-xl mx-4">
          <div className="flex items-center bg-gray-100 rounded overflow-hidden">
            <input
              className="flex-1 px-4 py-2 bg-transparent outline-none text-sm"
              placeholder="Search products, brands, categories..."
              value={term}
              onChange={(e) => setTerm(e.target.value)}/>
            <button
              type="submit"
              className="px-4 py-2 bg-indigo-600 text-white hover:bg-indigo-700"
              aria-label="Search">
              <ImSearch />
            </button>
          </div>
        </form>
        <div className="flex items-center space-x-6">
          <select className="border px-2 py-1 rounded">
            <option>UZ</option>
            <option>RU</option>
            <option>EN</option>
          </select>
        </div>
        <div className="flex items-center gap-4">
          <button className="p-2 rounded hover:bg-gray-100" title="Account">
            <IoPerson />
          </button>
          <Link to="/favorites" className="relative p-2 rounded hover:bg-gray-100" title="Saved Products">
            <CiHeart size={22} />
            {favorites.length > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs w-5 h-5 flex items-center justify-center rounded-full">
                {favorites.length}
              </span>
            )}
          </Link>
          <button className="p-2 rounded hover:bg-gray-100" title="Cart">
            <SlBasket />
          </button>
        </div>
        <button className="bg-blue-600 text-white px-4 py-1 rounded">
          Войти
        </button>
      </div>
      <nav className="bg-white border-t">
        <div className="container mx-auto px-4 py-2 overflow-x-auto">
          <div className="flex gap-5 text-sm justify-between">
            {[
              "All",
              "Men's clothing",
              "Shoes",
              "Women's clothing",
              "Jewelery",
              "Accessories",
              "Electronics",
            ].map((cat) => (
              <a
                key={cat}
                href="#"
                onClick={(e) => {
                  e.preventDefault();
                  sessionStorage.setItem(
                    "categoryFilter",
                    cat === "All" ? "" : cat
                  );
                  navigate("/");
                }}
                className="px-3 py-1 rounded hover:bg-gray-100 whitespace-nowrap"
              >
                {cat}
              </a>
            ))}
          </div>
        </div>
      </nav>
    </header>
  );
}
