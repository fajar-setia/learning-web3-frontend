import React, { useState } from "react";

export const Admin = ({ isConnected, onAddProduct, loading }) => {
  const [formData, setFormData] = useState({
    name: "",
    price: "",
    stock: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const result = await onAddProduct(
      formData.name,
      parseFloat(formData.price),
      parseInt(formData.stock)
    );

    if (result.success) {
      alert("✅ Produk berhasil ditambahkan!");
      setFormData({ name: "", price: "", stock: "" });
    } else {
      alert(`❌ Gagal: ${result.error}`);
    }
  };

  if (!isConnected) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">Hubungkan Wallet Anda</h2>
          <p className="text-gray-600">Seller harus connect MetaMask terlebih dahulu</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-2xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8">⚙️ Seller Dashboard</h2>

        <div className="bg-white p-8 rounded-lg border border-gray-200 shadow">
          <h3 className="text-2xl font-bold mb-6">Tambah Produk</h3>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div>
              <label className="block text-gray-700 font-bold mb-2">
                Nama Produk
              </label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                placeholder="Masukkan nama produk"
              />
            </div>

            <div className="grid grid-cols-2 gap-6">
              <div>
                <label className="block text-gray-700 font-bold mb-2">
                  Harga (PURCH)
                </label>
                <input
                  type="number"
                  name="price"
                  value={formData.price}
                  onChange={handleChange}
                  required
                  min="0"
                  step="0.01"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                  placeholder="Contoh: 50"
                />
              </div>

              <div>
                <label className="block text-gray-700 font-bold mb-2">
                  Stock
                </label>
                <input
                  type="number"
                  name="stock"
                  value={formData.stock}
                  onChange={handleChange}
                  required
                  min="1"
                  className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                  placeholder="Contoh: 100"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 disabled:bg-gray-400 transition text-lg"
            >
              {loading ? "Processing..." : "Tambah Produk"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};