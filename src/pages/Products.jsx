import React, { useEffect } from "react";
import { ProductList } from "../components/ProductList";

export const Products = ({ products, balance, loading, onBuy, isConnected }) => {
  if (!isConnected) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">Hubungkan Wallet Anda</h2>
          <p className="text-gray-600">Silakan connect MetaMask untuk melihat produk</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-7xl mx-auto px-4">
        <ProductList
          products={products}
          balance={balance}
          loading={loading}
          onBuy={onBuy}
        />
      </div>
    </div>
  );
};