import React from "react";
import { Link, useLocation } from "react-router-dom";

export const Navigation = ({ isConnected, account, onConnect, onDisconnect }) => {
  const location = useLocation();
  const shortAddress = account
    ? `${account.slice(0, 6)}...${account.slice(-4)}`
    : "";

  const isActive = (path) => location.pathname === path ? "text-blue-400 border-b-2 border-blue-400" : "text-gray-300 hover:text-white";

  return (
    <nav className="bg-gray-900 text-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
        {/* Logo */}
        <Link to="/" className="text-2xl font-bold text-blue-400 hover:text-blue-300">
          🛒 Web3Shop
        </Link>

        {/* Menu */}
        <div className="flex items-center gap-8">
          {isConnected && (
            <div className="flex gap-6">
              <Link
                to="/products"
                className={`transition pb-1 ${isActive("/products")}`}
              >
                📦 Products
              </Link>
              <Link
                to="/checkout"
                className={`transition pb-1 ${isActive("/checkout")}`}
              >
                🛒 Checkout
              </Link>
              <Link
                to="/orders"
                className={`transition pb-1 ${isActive("/orders")}`}
              >
                📜 Orders
              </Link>
              <Link
                to="/admin"
                className={`transition pb-1 ${isActive("/admin")}`}
              >
                ⚙️ Seller
              </Link>
            </div>
          )}

          {/* Wallet Info */}
          <div className="flex items-center gap-4">
            {isConnected ? (
              <>
                <div className="bg-gray-700 px-3 py-1 rounded text-sm">
                  {shortAddress}
                </div>
                <button
                  onClick={onDisconnect}
                  className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded font-semibold transition"
                >
                  Disconnect
                </button>
              </>
            ) : (
              <button
                onClick={onConnect}
                className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded-tl-[50px] rounded-br-[50px] hover:rounded-tl-none hover:rounded-br-none hover:rounded-bl-[50px] hover:rounded-tr-[50px] font-semibold transition-all duration-700"
              >
                Connect Wallet
              </button>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};