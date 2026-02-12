"use client";

import { useContext, useEffect, useState } from "react";
import { CartContext } from "../../context/cartcontext"; // Capital C
import Link from "next/link";

// Permanent products
const permanentProducts = [
  { id: "1", name: "Men's T-Shirt", price: 1500, image: "/tshirt.jpg" },
  { id: "2", name: "Women's Dress", price: 2500, image: "/dress.jfif" },
  { id: "3", name: "Smart Watch", price: 2000, image: "/smart watch.jpg" },
  { id: "4", name: "Classic Watch", price: 1000, image: "/watch.jfif" },
  { id: "5", name: "Running Shoes", price: 3000, image: "/running show.jpg" },
  { id: "6", name: "Leather Shoes", price: 4500, image: "/leather shoes.jfif" },
  { id: "7", name: "Jeans Pants", price: 2000, image: "/jeans pants.jfif" },
  { id: "8", name: "Sports Shoes", price: 3000, image: "/sport shoes.jfif" },
];

export default function ShopPage() {
  const { addToCart } = useContext(CartContext); // Capital C & function name fix
  const [products, setProducts] = useState(permanentProducts);

  useEffect(() => {
    const storedProducts = localStorage.getItem("products");
    if (storedProducts) {
      const dynamicProducts = JSON.parse(storedProducts);
      setProducts([...permanentProducts, ...dynamicProducts]);
    }
  }, []);

  return (
    <div className="p-8 bg-gray-100 min-h-screen">
      <h1 className="text-3xl font-bold mb-6">Shop</h1>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {products.map((p) => (
          <div key={p.id} className="bg-white p-4 shadow rounded flex flex-col justify-between">
            <div>
              <img src={p.image} alt={p.name} className="w-full h-48 object-cover mb-2 rounded" />
              <h2 className="font-bold text-xl">{p.name}</h2>
              <p className="text-green-600 font-semibold mb-2">Rs {p.price}</p>
            </div>

            <div className="mt-auto flex flex-col space-y-2">
              <button
                onClick={() => addToCart(p)}
                className="bg-blue-600 text-white py-2 rounded hover:bg-blue-700"
              >
                Add to Cart
              </button>

              <Link href="/cart" className="flex items-center justify-center space-x-2 text-gray-700 hover:text-gray-900 mt-1">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-1.293 2.707a1 1 0 00.293 1.293l1.414 1.414a1 1 0 001.293.293L12 17h6" />
                </svg>
                <span>Go to Cart</span>
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}