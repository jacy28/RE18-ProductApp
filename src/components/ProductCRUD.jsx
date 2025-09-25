import { useState, useEffect } from "react";
import axios from "axios";

export default function ProductCRUD() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [form, setForm] = useState({ title: "", price: "" });
  const [editingId, setEditingId] = useState(null);

  const API_URL = "https://fakestoreapi.com/products";

  // Fetch products
  const fetchProducts = async () => {
    setLoading(true);
    setError("");
    try {
      const res = await axios.get(API_URL);
      setProducts(res.data);
    } catch (err) {
      setError(err.message || "Failed to fetch products");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  // Create or Update product
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      if (editingId) {
        const res = await axios.put(`${API_URL}/${editingId}`, form);
        setProducts(products.map(p => (p.id === editingId ? res.data : p)));
        setEditingId(null);
      } else {
        const res = await axios.post(API_URL, form);
        setProducts([...products, res.data]);
      }
      setForm({ title: "", price: "" });
    } catch (err) {
      setError(err.message || "Failed to save product");
    }
  };

  // Delete product
  const handleDelete = async (id) => {
    try {
      await axios.delete(`${API_URL}/${id}`);
      setProducts(products.filter(p => p.id !== id));
    } catch (err) {
      setError(err.message || "Failed to delete product");
    }
  };

  // Edit product
  const handleEdit = (product) => {
    setForm({ title: product.title, price: product.price });
    setEditingId(product.id);
  };

  if (loading) return <p className="text-blue-500 text-center mt-8">Loading products...</p>;
  if (error) return <p className="text-red-500 text-center mt-8">{error}</p>;

  return (
    <div className="p-6 min-h-screen bg-gray-50">
      <h1 className="text-3xl font-bold mb-6 text-center">Product CRUD App</h1>

      {/* Form */}
      <form
        onSubmit={handleSubmit}
        className="mb-6 flex flex-col sm:flex-row gap-4 justify-center items-center"
      >
        <input
          type="text"
          placeholder="Product Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
          className="px-4 py-2 border rounded w-full sm:w-60"
          required
        />
        <input
          type="number"
          placeholder="Price"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: e.target.value })}
          className="px-4 py-2 border rounded w-full sm:w-40"
          required
        />
        <button
          type="submit"
          className="px-5 py-2 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
        >
          {editingId ? "Update" : "Add"}
        </button>
      </form>

      {/* Product List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white p-4 rounded-lg shadow hover:shadow-lg transition"
          >
            <h2 className="font-semibold text-lg">{product.title}</h2>
            <p className="text-gray-600 mb-4">${product.price}</p>
            <div className="flex gap-2">
              <button
                onClick={() => handleEdit(product)}
                className="flex-1 px-2 py-1 bg-yellow-400 text-white rounded hover:bg-yellow-500 transition"
              >
                Edit
              </button>
              <button
                onClick={() => handleDelete(product.id)}
                className="flex-1 px-2 py-1 bg-red-500 text-white rounded hover:bg-red-600 transition"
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
