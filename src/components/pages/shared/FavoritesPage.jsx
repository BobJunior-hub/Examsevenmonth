import React, { useContext, useEffect, useState } from "react";
import { FavoritesContext } from "../FavoritesContext";
import { Link } from "react-router-dom";

export default function FavoritesPage() {
  const { favorites, toggleFavorite } = useContext(FavoritesContext); 
  const [products, setProducts] = useState([]);

  useEffect(() => {
    if (favorites.length === 0) {
      setProducts([]);
      return;
    }
    Promise.all(
      favorites.map((id) =>
        fetch(`https://fakestoreapi.com/products/${id}`).then((res) =>
          res.json()
        )
      )
    ).then(setProducts);
  }, [favorites]);

  if (favorites.length === 0) {
    return (
      <div className="p-6 text-center">
        <h2 className="text-xl font-semibold mb-4">
          Нет сохраненных товаров
        </h2>
        <p>Добавьте товары в избранное, чтобы увидеть их здесь.</p>
      </div>
    );
  }
  return (
    <div className="p-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
      {products.map((product) => (
        <div
          key={product.id}
          className="bg-white p-4 rounded shadow hover:shadow-md flex flex-col">
          <Link to={`/product/${product.id}`}>
            <img
              src={product.image}
              alt={product.title}
              className="w-full h-40 object-contain mb-3"/>
            <h3 className="text-sm font-semibold line-clamp-2">{product.title}
            </h3>
          </Link>
          <div className="mt-auto pt-3 flex flex-col gap-2">
            <div className="text-indigo-600 font-bold">${product.price}</div>
            <div className="text-xs text-gray-500">{product.category}</div>
            <button onClick={() => toggleFavorite(product.id)}className="bg-red-500 text-white text-sm px-3 py-1 rounded hover:bg-red-600">
              Удалить
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
