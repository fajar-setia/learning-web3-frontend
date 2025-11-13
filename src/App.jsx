import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import { Navigation } from "./components/Navigation";
import { Footer } from "./components/Footer";
import { Home } from "./pages/Home";
import { Products } from "./pages/Products";
import { Checkout } from "./pages/Checkout";
import OrderHistory from "./pages/OrderHistory"
import { Admin } from "./pages/Admin";
import { NotFound } from "./pages/NotFound";
import { Web3Provider } from "./context/Web3Context";
import { useWeb3 } from "./ hooks/useWeb3";
import { useContract } from "./ hooks/useContract";

function AppContent() {
  const {
    account,
    signer,
    chainId,
    isConnected,
    loading,
    error,
    connectWallet,
    disconnectWallet,
    switchNetwork,
  } = useWeb3();

  const {
    balance,
    products,
    loading: contractLoading,
    fetchProducts,
    buyProduct,
    addProduct,
    getUserOrders,
  } = useContract(signer);

  React.useEffect(() => {
    if (isConnected && chainId === 31337) {
      fetchProducts();
    }
  }, [isConnected, chainId, fetchProducts]);

  return (
    <Router>
      <div className="min-h-screen bg-gray-50">
        {/* Navigation */}
        <Navigation
          isConnected={isConnected}
          account={account}
          onConnect={connectWallet}
          onDisconnect={disconnectWallet}
        />

        {/* Error Alert */}
        {error && (
          <div className="bg-red-100 border border-red-400 text-red-700 px-4 py-3 m-4 rounded">
            ❌ {error}
          </div>
        )}

        {/* Network Warning */}
        {isConnected && chainId !== 31337 && (
          <div className="bg-yellow-100 border border-yellow-400 text-yellow-700 px-4 py-3 m-4 rounded flex justify-between items-center">
            <span>
              ⚠️ Please switch to Hardhat Local network (Chain ID: 31337)
            </span>
            <button
              onClick={switchNetwork}
              className="bg-yellow-600 text-white px-4 py-2 rounded hover:bg-yellow-700"
            >
              Switch Network
            </button>
          </div>
        )}

        {/* Routes */}
        <Routes>
          <Route path="/" element={<Home isConnected={isConnected} />} />

          {isConnected && chainId === 31337 && (
            <>
              <Route
                path="/products"
                element={
                  <Products
                    products={products}
                    balance={balance}
                    loading={contractLoading}
                    onBuy={buyProduct}
                    isConnected={isConnected}
                  />
                }
              />
              <Route
                path="/checkout"
                element={
                  <Checkout
                    isConnected={isConnected}
                    onBuy={buyProduct}
                    loading={contractLoading}
                  />
                }
              />
              <Route
                path="/orders"
                element={
                  <OrderHistory
                    account={account}
                    getUserOrders={getUserOrders}
                    isConnected={isConnected}
                  />
                }
              />
              <Route
                path="/admin"
                element={
                  <Admin
                    isConnected={isConnected}
                    onAddProduct={addProduct}
                    loading={contractLoading}
                  />
                }
              />
            </>
          )}

          {/* 404 */}
          <Route path="*" element={<NotFound />} />
        </Routes>

        {/* Footer */}
        <Footer/>
      </div>
    </Router>
  );
}

function App() {
  return (
    <Web3Provider>
      <AppContent />
    </Web3Provider>
  );
}

export default App;