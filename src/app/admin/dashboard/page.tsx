"use client";

import { useContext, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { ProductContext, Product } from "../../../context/productcontext";

export default function Dashboard() {
  const router = useRouter();
  const { products, setProducts } = useContext(ProductContext);

  const [name, setName] = useState("");
  const [price, setPrice] = useState(0);
  const [image, setImage] = useState("");
  const [editId, setEditId] = useState<string | null>(null);

  useEffect(() => {
    const admin = localStorage.getItem("adminLoggedIn");
    if (!admin) router.push("/admin/login");
  }, []);

  const addOrUpdateProduct = () => {
    if (!name || !price || !image) {
      alert("Fill all fields");
      return;
    }

    if (editId) {
      setProducts(
        products.map((p) =>
          p.id === editId ? { ...p, name, price, image } : p
        )
      );
      setEditId(null);
    } else {
      const newProduct: Product = {
        id: Date.now().toString(),
        name,
        price,
        image,
      };
      setProducts([...products, newProduct]);
    }

    setName("");
    setPrice(0);
    setImage("");
  };

  const editProduct = (p: Product) => {
    setName(p.name);
    setPrice(p.price);
    setImage(p.image);
    setEditId(p.id);
  };

  const deleteProduct = (id: string) => {
    setProducts(products.filter((p) => p.id !== id));
  };

  const logout = () => {
    localStorage.removeItem("adminLoggedIn");
    router.push("/admin/login");
  };

  return (
    <div className="min-h-screen p-8 bg-gray-100">
      <div className="flex justify-between mb-6">
        <h1 className="text-3xl font-bold">Admin Dashboard</h1>
        <button
          onClick={logout}
          className="bg-red-600 text-white px-4 py-2 rounded"
        >
          Logout
        </button>
      </div>

      {/* Add / Edit Form */}
      <div className="bg-white p-6 shadow rounded mb-8">
        <h2 className="text-xl font-bold mb-4">
          {editId ? "Edit Product" : "Add Product"}
        </h2>
        <input
          type="text"
          placeholder="Product Name"
          className="border p-2 mr-2 mb-2"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <input
          type="number"
          placeholder="Price"
          className="border p-2 mr-2 mb-2"
          value={price}
          onChange={(e) => setPrice(Number(e.target.value))}
        />
        <input
          type="text"
          placeholder="Image URL"
          className="border p-2 mr-2 mb-2"
          value={image}
          onChange={(e) => setImage(e.target.value)}
        />
        <button
          onClick={addOrUpdateProduct}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          {editId ? "Update Product" : "Add Product"}
        </button>
      </div>

      {/* Product List */}
      <div className="bg-white p-6 shadow rounded">
        <h2 className="text-xl font-bold mb-4">All Products</h2>
        {products.length === 0 && <p>No products added yet.</p>}
        {products.map((p) => (
          <div
            key={p.id}
            className="flex justify-between items-center border p-3 mb-2"
          >
            <div className="flex items-center space-x-4">
              <img
                src={p.image}
                alt={p.name}
                className="w-16 h-16 object-cover rounded"
              />
              <div>
                <p className="font-bold">{p.name}</p>
                <p>Rs {p.price}</p>
              </div>
            </div>
            <div className="flex space-x-2">
              <button
                onClick={() => editProduct(p)}
                className="bg-yellow-500 text-white px-3 py-1 rounded"
              >
                Edit
              </button>
              <button
                onClick={() => deleteProduct(p.id)}
                className="bg-red-500 text-white px-3 py-1 rounded"
              >
                Delete
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}