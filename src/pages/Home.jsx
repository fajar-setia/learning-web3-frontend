import React from "react";
import { Link } from "react-router-dom";

export const Home = ({ isConnected }) => {
  const fitur = [
    {
      icon: "🔐",
      title: "Aman",
      desk: "Smart Contract terverifikasi di blockchain",
    },
    {
      icon: "⚡",
      title: "Cepat",
      desk: "Transaksi langsung ke seller dalam hitungan detik",
    },
    {
      icon: "💎",
      title: "Transparan",
      desk: "Semua transaksi tercatat di blockchain",
    },
  ];

  return (
    <div className="min-h-screen bg-zinc-800 text-white">
      {/* Hero Section */}
      <div className="max-w-7xl mx-auto px-4 py-20 text-center">
        <h1 className="text-5xl font-bold mb-6">Welcome to Web3Shop</h1>
        <p className="text-xl opacity-90 mb-8">
          Belanja Produk dengan Blockchain Technology & ERC20 Token
        </p>

        {isConnected ? (
          <div className="flex gap-4 justify-center">
            <Link
              to="/products"
              className="bg-white text-blue-600 px-8 py-3 rounded-lg font-bold hover:bg-gray-100 transition"
            >
              🛍️ Belanja Sekarang
            </Link>
            <Link
              to="/orders"
              className="bg-blue-500 text-white px-8 py-3 rounded-lg font-bold hover:bg-blue-600 transition-all hover:scale-102 duration-500 shadow-lg shadow-white hover:shadow-2xl"
            >
              📜 Lihat Pesanan
            </Link>
          </div>
        ) : (
          <p className="text-lg opacity-75">
            Hubungkan wallet MetaMask Anda untuk memulai berbelanja
          </p>
        )}
      </div>

      {/* Features Section */}
      <div className="max-w-7xl mx-auto px-4 py-12 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {fitur.map((item, index) => (
          <div
            key={index}
            className="bg-black/15 bg-opacity-10 p-6 rounded-4xl text-center hover:bg-opacity-20 transition-all hover:scale-105 duration-500"
          >
            <p className="text-3xl mb-2">{item.icon}</p>
            <h3 className="text-xl font-bold mb-2">{item.title}</h3>
            <p className="opacity-80">{item.desk}</p>
          </div>
        ))}
      </div>
    </div>
  );
};
