import React, { useContext } from "react";
import { Link } from "react-router-dom";
import { FavoritesContext } from "../FavoritesContext";

export default function ProductCard({ product }) {
  const { favorites, toggleFavorite } = useContext(FavoritesContext);
  const saved = favorites.includes(product.id);

  return (
    <div className="bg-white p-3 rounded shadow-sm flex flex-col">
      <Link to={`/product/${product.id}`} className="block">
        <img
          src={product.image}
          alt={product.title}
          className="w-full h-40 object-contain mb-3 bg-gray-50"
        />
        <h3 className="text-sm font-semibold line-clamp-2">
          {product.title}
        </h3>
      </Link>
      <div className="mt-auto flex items-center justify-between gap-2 pt-3">
        <div>
          <div className="text-indigo-600 font-bold">${product.price}</div>
          <div className="text-xs text-gray-500">{product.category}</div>
        </div>
      </div>
      <div className="flex items-center gap-2 justify-center m-2">
        <button
          onClick={() => toggleFavorite(product.id)}
          className={`px-20 py-1 rounded items-center border ${
            saved
              ? "bg-white text-black"
              : "bg-blue-500 text-white"
          }`}
          title="Save">
          {saved ? "Saved" : "Save"}
        </button>
      </div>
    </div>
  );
}
