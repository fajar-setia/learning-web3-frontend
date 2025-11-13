import React, { useEffect, useState } from "react";

const OrderHistoryComponent = ({ account, getUserOrders, isConnected }) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (isConnected && account) {
      loadOrders();
    }
  }, [isConnected, account]);

  const loadOrders = async () => {
    setLoading(true);
    const result = await getUserOrders(account);
    setOrders(result);
    setLoading(false);
  };

  if (!isConnected) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">🔐 Connect Your Wallet</h2>
          <p className="text-gray-600">
            Please connect MetaMask to view your orders
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-12">
      <div className="max-w-4xl mx-auto px-4">
        <h2 className="text-3xl font-bold mb-8">📜 Order History</h2>

        {loading ? (
          <div className="flex items-center justify-center h-64">
            <div className="text-center">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
              <p className="text-gray-500">Loading orders...</p>
            </div>
          </div>
        ) : orders.length === 0 ? (
          <div className="text-center py-12 bg-white rounded-lg border border-gray-200">
            <p className="text-4xl mb-4">📭</p>
            <p className="text-xl font-bold text-gray-700">No orders yet</p>
            <p className="text-gray-600 mt-2">Start shopping to create your first order</p>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => (
              <div
                key={order.id}
                className="bg-white p-6 rounded-lg border border-gray-200 shadow hover:shadow-lg transition"
              >
                <div className="grid grid-cols-2 md:grid-cols-5 gap-4">
                  <div>
                    <p className="text-gray-600 text-sm font-semibold">Order ID</p>
                    <p className="font-bold text-lg text-blue-600">#{order.id}</p>
                  </div>

                  <div>
                    <p className="text-gray-600 text-sm font-semibold">Product ID</p>
                    <p className="font-bold text-lg">#{order.productId}</p>
                  </div>

                  <div>
                    <p className="text-gray-600 text-sm font-semibold">Quantity</p>
                    <p className="font-bold text-lg">{order.quantity} units</p>
                  </div>

                  <div>
                    <p className="text-gray-600 text-sm font-semibold">Total</p>
                    <p className="font-bold text-lg text-green-600">
                      {parseFloat(order.totalPrice).toFixed(2)} PURCH
                    </p>
                  </div>

                  <div>
                    <p className="text-gray-600 text-sm font-semibold">Status</p>
                    <p className="font-bold text-lg">
                      {order.completed ? "✅ Completed" : "⏳ Pending"}
                    </p>
                  </div>
                </div>

                <div className="border-t mt-4 pt-4">
                  <p className="text-gray-500 text-sm">
                    📅 {order.timestamp.toLocaleString("id-ID")}
                  </p>
                  <p className="text-gray-500 text-sm mt-1">
                    🏪 Seller: {order.buyer.slice(0, 6)}...{order.buyer.slice(-4)}
                  </p>
                </div>
              </div>
            ))}

            <div className="bg-blue-50 border border-blue-200 p-4 rounded-lg mt-6">
              <p className="text-blue-800 text-sm">
                📊 Total Orders: <span className="font-bold">{orders.length}</span> | 
                Total Spent: <span className="font-bold">
                  {(orders.reduce((sum, order) => sum + parseFloat(order.totalPrice), 0)).toFixed(2)} PURCH
                </span>
              </p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
export default OrderHistoryComponent;