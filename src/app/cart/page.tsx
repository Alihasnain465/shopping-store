"use client";

import { useContext } from "react";
import { CartContext } from "../../context/cartcontext";
import Link from "next/link";

export default function CartPage() {
  const { cart, removeFromCart, clearCart } = useContext(CartContext);

  // Total price calculate
  const total = cart.reduce((sum, item) => sum + item.price * (item.quantity || 1), 0);

  return (
    <div className="min-h-screen bg-gradient-to-b from-green-100 to-green-200 p-8 flex flex-col">
      <h1 className="text-4xl font-bold text-green-800 mb-6 text-center">
        Your Cart
      </h1>

      {cart.length === 0 ? (
        <p className="text-center text-gray-700 text-lg mb-6">
          Your cart is empty.
        </p>
      ) : (
        <div className="max-w-5xl mx-auto w-full space-y-4">
          {cart.map((item) => (
            <div
              key={item.id}
              className="flex flex-col md:flex-row items-center justify-between bg-white p-4 rounded shadow"
            >
              <img
                src={item.image}
                alt={item.name}
                className="w-32 h-32 object-cover rounded mb-2 md:mb-0"
              />
              <div className="flex-1 md:ml-6">
                <h2 className="font-bold text-xl">{item.name}</h2>
                <p className="text-green-600 font-semibold">
                  Rs {item.price} x {item.quantity || 1}
                </p>
              </div>
              <button
                onClick={() => removeFromCart(item.id)}
                className="bg-red-600 text-white py-2 px-4 rounded hover:bg-red-700 mt-2 md:mt-0"
              >
                Remove
              </button>
            </div>
          ))}

          {/* Total & Clear Cart */}
          <div className="flex flex-col md:flex-row justify-between items-center bg-white p-4 rounded shadow mt-4">
            <p className="text-2xl font-bold text-green-800">
              Total: Rs {total}
            </p>
            <div className="flex space-x-4 mt-2 md:mt-0">
              <button
                onClick={clearCart}
                className="bg-red-600 text-white py-2 px-4 rounded hover:bg-red-700"
              >
                Clear Cart
              </button>

              {/* Back to Contact button */}
              <Link
                href="/contact"
                className="bg-blue-600 text-white py-2 px-4 rounded hover:bg-blue-700"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}