"use client";

import { useState } from "react";
import Link from "next/link";

export default function ContactPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = () => {
    if (!name || !email || !message) {
      alert("Please fill all fields");
      return;
    }

    alert("Message Sent Successfully!");
    setName("");
    setEmail("");
    setMessage("");
  };

  return (
    <div className="min-h-screen bg-gradient-to-r from-green-200 via-green-300 to-green-400 flex flex-col justify-center items-center p-6">
      
      <div className="bg-white shadow-2xl rounded-lg p-10 w-full max-w-lg">
        <h1 className="text-3xl font-bold text-center mb-6 text-green-700">
          Contact Us
        </h1>

        <input
          type="text"
          placeholder="Your Name"
          className="w-full border p-3 mb-4 rounded focus:outline-green-500"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Your Email"
          className="w-full border p-3 mb-4 rounded focus:outline-green-500"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <textarea
          placeholder="Your Message"
          className="w-full border p-3 mb-4 rounded focus:outline-green-500"
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
        />

        <button
          onClick={handleSubmit}
          className="w-full bg-green-600 text-white py-3 rounded hover:bg-green-700 transition mb-6"
        >
          Send Message
        </button>

        {/* Navigation Buttons */}
        <div className="flex justify-between space-x-4">
          <Link
            href="/about"
            className="flex-1 text-center bg-blue-600 text-white py-3 rounded hover:bg-blue-700 transition"
          >
            Go to About
          </Link>

          <Link
            href="/cart"
            className="flex-1 text-center bg-purple-600 text-white py-3 rounded hover:bg-purple-700 transition"
          >
            Back to Cart
          </Link>
        </div>
      </div>
    </div>
  );
}