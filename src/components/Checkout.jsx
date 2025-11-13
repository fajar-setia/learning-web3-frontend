import React, { useContext, useState } from "react";
import { Web3Context } from "../context/Web3Context";

export const CheckoutComponent = ({ isConnected, onBuy, loading, balance }) => {
  const { cart, clearCart } = useContext(Web3Context);
  const [checkoutStatus, setCheckoutStatus] = useState("");

  if (!isConnected) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">🔐 Connect Your Wallet</h2>
          <p className="text-gray-600">
            Please connect MetaMask to proceed with checkout
          </p>
        </div>
      </div>
    );
  }

  if (cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 py-12">
        <div className="max-w-2xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold mb-4">🛒 Cart is Empty</h2>
          <p className="text-gray-600 mb-8">Add products to start shopping</p>
        </div>
      </div>
    );
  }

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const hasEnoughBalance = parseFloat(balance) >= totalPrice;

  const handleCheckout = async () => {
    try {
      setCheckoutStatus("Processing checkout...");

      for (let item of cart) {
        const result = await onBuy(item.id, item.quantity);
        if (!result.success) {
          setCheckoutStatus(`❌ Failed: ${result.error}`);
          return;
        }
      }

      setCheckoutStatus("✅ Checkout successful! All items purchased.");
      clearCart();

      setTimeout(() => {
        setCheckoutStatus("");
      }, 3000);
    } catch (error) {
      setCheckoutStatus(`❌ Error: ${error.message}`);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-2xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8">🛒 Order Summary</h2>

        {/* Items */}
        <div className="space-y-4 mb-8">
          {cart.map((item) => (
            <div
              key={item.id}
              className="bg-white p-6 rounded-lg border border-gray-200 flex justify-between items-center"
            >
              <div>
                <h3 className="font-bold text-lg">{item.name}</h3>
                <p className="text-gray-600">
                  {item.quantity} x {item.price} = {(item.quantity * item.price).toFixed(2)} PURCH
                </p>
              </div>
              <p className="text-2xl font-bold text-blue-600">
                {(item.quantity * item.price).toFixed(2)}
              </p>
            </div>
          ))}
        </div>

        {/* Checkout Info */}
        <div className="bg-white p-6 rounded-lg border-2 border-blue-500 mb-8">
          <div className="flex justify-between items-center mb-4">
            <h3 className="text-2xl font-bold">Total</h3>
            <p className="text-3xl font-bold text-blue-600">
              {totalPrice.toFixed(2)} PURCH
            </p>
          </div>

          <div className="border-t pt-4 mb-4">
            <p className="text-gray-600 text-sm">Your Balance</p>
            <p className="text-xl font-bold text-green-600">
              {parseFloat(balance).toFixed(2)} PURCH
            </p>
          </div>

          {!hasEnoughBalance && (
            <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 rounded">
              ⚠️ Insufficient balance for this purchase
            </div>
          )}
        </div>

        {/* Status Message */}
        {checkoutStatus && (
          <div
            className={`mb-8 p-4 rounded-lg ${
              checkoutStatus.includes("✅")
                ? "bg-green-100 border border-green-400 text-green-700"
                : checkoutStatus.includes("❌")
                ? "bg-red-100 border border-red-400 text-red-700"
                : "bg-blue-100 border border-blue-400 text-blue-700"
            }`}
          >
            {checkoutStatus}
          </div>
        )}

        {/* Action Buttons */}
        <div className="space-y-3">
          <button
            onClick={handleCheckout}
            disabled={loading || !hasEnoughBalance}
            className={`w-full py-3 rounded-lg font-bold text-lg transition ${
              !hasEnoughBalance
                ? "bg-gray-400 text-gray-600 cursor-not-allowed"
                : "bg-blue-600 text-white hover:bg-blue-700 disabled:bg-gray-400"
            }`}
          >
            {loading ? "⏳ Processing..." : "💳 Complete Purchase"}
          </button>

          <button
            onClick={() => clearCart()}
            className="w-full bg-gray-300 text-gray-800 py-2 rounded-lg font-bold hover:bg-gray-400 transition"
          >
            Clear Cart
          </button>
        </div>
      </div>
    </div>
  );
};