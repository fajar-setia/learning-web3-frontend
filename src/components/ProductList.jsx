import React, { useContext } from "react";
import { Web3Context } from "../context/Web3Context";

export const ProductList = ({ products, balance, loading, onBuy }) => {
  const { addToCart } = useContext(Web3Context);

  const handleAddToCart = (product) => {
    const quantity = prompt(
      `Add "${product.name}" to cart?\n\nPrice: ${product.price} PURCH\n\nQuantity:`,
      "1"
    );
    
    if (!quantity) return;
    
    const qty = parseInt(quantity);
    if (isNaN(qty) || qty <= 0) {
      alert("❌ Invalid quantity");
      return;
    }

    const totalPrice = product.price * qty;
    if (parseFloat(balance) < totalPrice) {
      alert("❌ Insufficient balance");
      return;
    }

    addToCart(product, qty);
    alert(`✅ ${qty} x ${product.name} ditambahkan ke keranjang`);
  };

  const handleBuyNow = async (productId, price) => {
    const quantity = prompt(
      `Berapa banyak yang ingin dibeli?\n\nHarga: ${price} PURCH`,
      "1"
    );
    
    if (!quantity) return;
    
    const qty = parseInt(quantity);
    if (isNaN(qty) || qty <= 0) {
      alert("❌ Invalid quantity");
      return;
    }

    const totalPrice = price * qty;
    if (parseFloat(balance) < totalPrice) {
      alert("❌ Insufficient balance");
      return;
    }

    const result = await onBuy(productId, qty);
    if (result.success) {
      alert(`✅ Pembelian berhasil!\nTX: ${result.txHash}`);
    } else {
      alert(`❌ Pembelian gagal: ${result.error}`);
    }
  };

  return (
    <div className="w-full">
      <div className="mb-8 bg-linier-to-r from-green-400 to-green-600 text-white p-6 rounded-lg shadow-lg">
        <h2 className="text-2xl font-bold">💰 Your Balance</h2>
        <p className="text-4xl font-bold mt-2">{parseFloat(balance).toFixed(2)} PURCH</p>
      </div>

      <h2 className="text-3xl font-bold mb-8">📦 Available Products</h2>

      {loading ? (
        <div className="flex items-center justify-center h-64">
          <div className="text-center">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
            <p className="text-gray-500">Loading products...</p>
          </div>
        </div>
      ) : products.length === 0 ? (
        <div className="text-center py-12 bg-gray-100 rounded-lg">
          <p className="text-gray-600 text-xl">📭 No products available yet</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product) => {
            const hasEnoughBalance = parseFloat(balance) >= product.price;
            const isOutOfStock = product.stock === 0;

            return (
              <div
                key={product.id}
                className="bg-white rounded-lg border border-gray-300 overflow-hidden hover:shadow-xl transition-shadow duration-300"
              >
                {/* Product Header */}
                <div className="bg-linier-to-r from-blue-500 to-blue-600 text-white p-4">
                  <h3 className="text-xl font-bold truncate">{product.name}</h3>
                  <p className="text-sm opacity-75">
                    Seller: {product.seller.slice(0, 6)}...{product.seller.slice(-4)}
                  </p>
                </div>

                {/* Product Body */}
                <div className="p-6">
                  {/* Price */}
                  <div className="mb-4 pb-4 border-b border-gray-200">
                    <p className="text-gray-600 text-sm mb-1">Price per item</p>
                    <p className="text-3xl font-bold text-blue-600">
                      {product.price} PURCH
                    </p>
                  </div>

                  {/* Stock */}
                  <div className="mb-4">
                    <p className="text-gray-600 text-sm">Available Stock</p>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex-1 bg-gray-200 rounded-full h-2">
                        <div
                          className={`h-2 rounded-full transition-all ${
                            product.stock > 5
                              ? "bg-green-500"
                              : product.stock > 0
                              ? "bg-yellow-500"
                              : "bg-red-500"
                          }`}
                          style={{
                            width: `${Math.min((product.stock / 10) * 100, 100)}%`,
                          }}
                        ></div>
                      </div>
                      <span className="font-bold text-gray-800">
                        {product.stock} units
                      </span>
                    </div>
                  </div>

                  {/* Buttons */}
                  <div className="space-y-2">
                    <button
                      onClick={() => handleAddToCart(product)}
                      disabled={isOutOfStock || loading}
                      className="w-full bg-gray-200 text-gray-800 font-bold py-2 px-4 rounded-lg hover:bg-gray-300 disabled:bg-gray-100 disabled:text-gray-400 transition"
                    >
                      🛒 Add to Cart
                    </button>

                    <button
                      onClick={() => handleBuyNow(product.id, product.price)}
                      disabled={isOutOfStock || !hasEnoughBalance || loading}
                      className={`w-full font-bold py-2 px-4 rounded-lg transition ${
                        isOutOfStock
                          ? "bg-gray-400 text-gray-600 cursor-not-allowed"
                          : !hasEnoughBalance
                          ? "bg-orange-400 text-white cursor-not-allowed"
                          : "bg-blue-600 text-white hover:bg-blue-700"
                      }`}
                    >
                      {isOutOfStock
                        ? "❌ Out of Stock"
                        : !hasEnoughBalance
                        ? "💸 Insufficient Balance"
                        : "⚡ Buy Now"}
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
};