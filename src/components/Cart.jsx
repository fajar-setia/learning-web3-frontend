import React, { useContext } from "react";
import { Web3Context } from "../context/Web3Context";

export const Cart = ({ onCheckout, loading }) => {
  const { cart, removeFromCart, updateQuantity, clearCart } = useContext(Web3Context);

  if (cart.length === 0) {
    return (
      <div className="text-center py-12 bg-gray-50 rounded-lg">
        <p className="text-4xl mb-4">🛒</p>
        <p className="text-xl font-bold text-gray-700 mb-2">Cart Kosong</p>
        <p className="text-gray-600">Tambahkan produk untuk memulai belanja</p>
      </div>
    );
  }

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="space-y-6">
      {/* Cart Items */}
      <div className="space-y-4">
        {cart.map((item) => (
          <div
            key={item.id}
            className="bg-white p-6 rounded-lg border border-gray-200 shadow hover:shadow-lg transition"
          >
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-xl font-bold text-gray-800">{item.name}</h3>
                <p className="text-sm text-gray-600 mt-1">
                  Price: {item.price} PURCH/unit
                </p>
              </div>
              <button
                onClick={() => removeFromCart(item.id)}
                className="text-red-500 hover:text-red-700 text-2xl"
                title="Remove from cart"
              >
                ×
              </button>
            </div>

            <div className="flex items-center justify-between">
              {/* Quantity Control */}
              <div className="flex items-center gap-3 bg-gray-100 rounded-lg p-2">
                <button
                  onClick={() => updateQuantity(item.id, item.quantity - 1)}
                  className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold w-8 h-8 rounded"
                >
                  −
                </button>
                <input
                  type="number"
                  value={item.quantity}
                  onChange={(e) => {
                    const qty = parseInt(e.target.value);
                    if (!isNaN(qty) && qty > 0) {
                      updateQuantity(item.id, qty);
                    }
                  }}
                  className="w-12 text-center font-bold bg-white border border-gray-300 rounded"
                  min="1"
                />
                <button
                  onClick={() => updateQuantity(item.id, item.quantity + 1)}
                  className="bg-gray-300 hover:bg-gray-400 text-gray-800 font-bold w-8 h-8 rounded"
                >
                  +
                </button>
              </div>

              {/* Subtotal */}
              <div className="text-right">
                <p className="text-sm text-gray-600">Subtotal</p>
                <p className="text-2xl font-bold text-blue-600">
                  {(item.price * item.quantity).toFixed(2)} PURCH
                </p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Summary */}
      <div className="bg-linier-to-r from-blue-600 to-blue-700 text-white p-8 rounded-lg shadow-lg">
        <div className="flex justify-between items-center mb-6">
          <div>
            <p className="text-sm opacity-75">Total Items</p>
            <p className="text-3xl font-bold">
              {cart.reduce((sum, item) => sum + item.quantity, 0)} items
            </p>
          </div>
          <div className="text-right">
            <p className="text-sm opacity-75">Total Price</p>
            <p className="text-4xl font-bold">{totalPrice.toFixed(2)} PURCH</p>
          </div>
        </div>

        {/* Buttons */}
        <div className="space-y-3">
          <button
            onClick={onCheckout}
            disabled={loading}
            className="w-full bg-white text-blue-600 font-bold py-3 rounded-lg hover:bg-gray-100 disabled:bg-gray-300 disabled:text-gray-500 transition text-lg"
          >
            {loading ? "⏳ Processing..." : "💳 Proceed to Checkout"}
          </button>

          <button
            onClick={clearCart}
            className="w-full bg-blue-500 hover:bg-blue-600 text-white font-bold py-2 rounded-lg transition"
          >
            Clear Cart
          </button>
        </div>
      </div>
    </div>
  );
};