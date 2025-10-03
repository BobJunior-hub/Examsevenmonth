import myPhoto from "../img/pic/hero.png"
import mylink1 from "../img/pic/link1.png"
import mylink2 from "../img/pic/link2.png"
import React, { useEffect, useState } from "react";
import { IoBagSharp } from "react-icons/io5";
import ProductCard from "./shared/ProductCard";

export default function Home() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [query, setQuery] = useState(""); 
  const [inputValue, setInputValue] = useState("");
  const [category, setCategory] = useState("");

  useEffect(() => {
    fetch("https://fakestoreapi.com/products").then((res) => res.json())
      .then((data) => {setProducts(data);setLoading(false);
      })
      .catch((err) => {
        console.error("Failed to load products:", err);setLoading(false);
      });
    const s = sessionStorage.getItem("searchQuery") || "";
    const c = sessionStorage.getItem("categoryFilter") || "";setInputValue(s);setQuery(s);setCategory(c);
    sessionStorage.removeItem("searchQuery");
    sessionStorage.removeItem("categoryFilter");
  }, []);

  const filtered = products.filter((p) => {
    const matchesQuery =
      !query ||
      p.title.toLowerCase().includes(query.toLowerCase()) ||
      p.description.toLowerCase().includes(query.toLowerCase());
    const matchesCategory = !category || p.category === category;
    return matchesQuery && matchesCategory;
  });

  const handleSearchSubmit = (e) => {
    e.preventDefault();
    setQuery(inputValue.trim());
  };

  const handleClear = () => {
    setInputValue("");
    setQuery("");
    setCategory("");
  };

  return (
    <div className="py-6">
    <section className="mb-6 p-10">
  <div className="bg-gradient-to-r from-indigo-500 to-purple-500 rounded-lg p-0 text-white flex flex-col md:flex-row items-center gap-6">
    <div className=" w-full h-[400px] md:h-[400px]">
      <img
        src={myPhoto}
        alt="hero"
        className="w-full h-full object-cover rounded-lg"
      />
    </div>
  </div>
<section className=" pt-10 mb-10 px-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
  <div className="bg-yellow-400 text-black rounded-lg p-6 shadow-lg 
    flex flex-col items-center justify-center text-center gap-3 min-h-[220px] 
    overflow-hidden break-words">
    <h3 className="text-xl font-bold">Добро пожаловать!</h3>
    <p className="text-sm break-words">
      Войдите, чтобы оставлять отзывы и пользоваться другими функциями авторизованных пользователей.
    </p>
    <button className="bg-blue-600 text-white px-6 py-2 rounded w-full sm:w-auto">
      Войти в личный кабинет
    </button>
  </div>
  <div className="bg-gray-400 text-black rounded-lg p-6 shadow-lg 
    flex flex-col items-center justify-center text-center min-h-[220px] 
    overflow-hidden break-words">
    <p className="text-sm mb-2 break-words">Покупать как юрлицо</p>
    <IoBagSharp size={30} />
  </div>
  <div className="bg-gray-300 text-black rounded-lg p-6 shadow-lg 
    flex flex-col items-center justify-center min-h-[220px] overflow-hidden">
    <img src={mylink1} alt="promo1" className="max-h-[100px] object-contain" />
  </div>
  <div className="bg-pink-700 text-white rounded-lg p-6 shadow-lg 
    flex flex-col items-center justify-center min-h-[220px] overflow-hidden">
    <img src={mylink2} alt="promo2" className="max-h-[100px] object-contain" />
  </div>
</section>
</section>
      <section>
        {loading ? (
          <div>Loading products...</div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            {filtered.map((p) => (
              <ProductCard key={p.id} product={p} />
            ))}
          </div>
        )}
      </section>
      
    </div>
  );
}
