import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import { IoMdArrowRoundBack } from "react-icons/io";


export default function ProductDetail() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {fetch(`https://fakestoreapi.com/products/${id}`)
        .then((r) => r.json()).then((data) => {setProduct(data);
        const favs = JSON.parse(localStorage.getItem("favorites") || "[]");
        setSaved(favs.includes(data.id));
      }).catch((err) => console.error("Error loading product:", err));}, [id]);

  const toggleSave = () => {
    if (!product) return;
    const favs = JSON.parse(localStorage.getItem("favorites") || "[]");let next;
    if (favs.includes(product.id)) {next = favs.filter((x) => x !== product.id);setSaved(false);
    } else {next = [...favs, product.id];setSaved(true);
    }
    localStorage.setItem("favorites", JSON.stringify(next));
  };
  if (!product) return <div className="py-10">Loading product...</div>;

  return (
    <div className="py-8">
      <div className="mb-4">
        <Link to="/" className="text-indigo-600 hover:underline">
        <button className="flex items-center gap-2 px-4 py-2 bg-indigo-600 text-white rounded ml-5">
            <IoMdArrowRoundBack className="text-lg" />Back to shop
        </button>
        </Link>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 bg-white p-6 rounded shadow-sm">
        <div className="flex items-center justify-center">
          <img src={product.image} alt={product.title} className="max-h-[500px] object-contain"/>
        </div>
        <div className="flex flex-col">
          <h1 className="text-2xl font-bold mb-2">{product.title}</h1>
          <div className="text-2xl text-indigo-600 font-semibold mb-4">${product.price}
          </div>
          <div className="text-sm text-gray-600 mb-4">{product.category}</div>
          <p className="text-gray-700 mb-6">{product.description}</p>
          <div className="flex items-center gap-3">
            <button className="px-4 py-2 bg-indigo-600 text-white rounded hover:bg-indigo-700">
              Add to Cart
            </button>
            <button onClick={toggleSave}className={`px-4 py-2 border rounded ${saved ? "bg-yellow-200 border-yellow-400" : "bg-white"}`}>{saved ? "Saved" : "Save"}</button>
          </div>
          <div className="mt-6 text-sm text-gray-500">
            Rating: {product.rating?.rate} ⭐ ({product.rating?.count} reviews)
          </div>
        </div>
      </div>
    </div>
  );
}
