import React, { useContext } from "react";
import { Web3Context } from "../context/Web3Context";

export const Checkout = ({ isConnected, onBuy, loading }) => {
  const { cart, removeFromCart, clearCart } = useContext(Web3Context);

  if (!isConnected) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">Hubungkan Wallet Anda</h2>
          <p className="text-gray-600">Silakan connect MetaMask untuk melakukan checkout</p>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">🛒 Keranjang Kosong</h2>
          <p className="text-gray-600 mb-8">Tambahkan produk untuk memulai belanja</p>
        </div>
      </div>
    );
  }

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-2xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8">🛒 Checkout</h2>

        <div className="space-y-4 mb-8">
          {cart.map((item) => (
            <div
              key={item.id}
              className="bg-white p-6 rounded-lg border border-gray-200 flex justify-between items-center"
            >
              <div>
                <h3 className="font-bold text-lg">{item.name}</h3>
                <p className="text-gray-600">
                  {item.quantity} x {item.price} = {item.quantity * item.price} PURCH
                </p>
              </div>
              <button
                onClick={() => removeFromCart(item.id)}
                className="bg-red-500 text-white px-4 py-2 rounded hover:bg-red-600"
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        <div className="bg-white p-6 rounded-lg border-2 border-blue-500 mb-8">
          <h3 className="text-2xl font-bold mb-4">Total</h3>
          <p className="text-3xl font-bold text-blue-600">{totalPrice} PURCH</p>
        </div>

        <button
          onClick={async () => {
            for (let item of cart) {
              await onBuy(item.id, item.quantity);
            }
            clearCart();
          }}
          disabled={loading}
          className="w-full bg-blue-600 text-white py-3 rounded-lg font-bold hover:bg-blue-700 disabled:bg-gray-400 transition text-lg"
        >
          {loading ? "Processing..." : "Checkout Sekarang"}
        </button>

        <button
          onClick={clearCart}
          className="w-full mt-4 bg-gray-300 text-gray-800 py-3 rounded-lg font-bold hover:bg-gray-400 transition"
        >
          Clear Cart
        </button>
      </div>
    </div>
  );
};