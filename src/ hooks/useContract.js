import { useState, useEffect, useCallback } from "react";
import { ethers } from "ethers";
import ABI from "../utils/abi.json";
import {
  PURCHASE_TOKEN_ADDRESS,
  ECOMMERCE_PLATFORM_ADDRESS,
} from "../utils/Constants";

export const useContract = (signer) => {
  const [tokenContract, setTokenContract] = useState(null);
  const [platformContract, setPlatformContract] = useState(null);
  const [balance, setBalance] = useState("0");
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  // Initialize contracts
  useEffect(() => {
    if (signer) {
      try {
        const token = new ethers.Contract(
          PURCHASE_TOKEN_ADDRESS,
          ABI.purchaseToken,
          signer
        );
        const platform = new ethers.Contract(
          ECOMMERCE_PLATFORM_ADDRESS,
          ABI.ecommercePlatform,
          signer
        );

        setTokenContract(token);
        setPlatformContract(platform);

        fetchBalance(token, signer);
      } catch (err) {
        setError(err.message);
      }
    }
  }, [signer]);

  // Fetch Balance
  const fetchBalance = useCallback(async (contract, signer) => {
    try {
      const userAddress = await signer.getAddress();
      const bal = await contract.balanceOf(userAddress);
      setBalance(ethers.formatUnits(bal, 18));
    } catch (err) {
      setError(err.message);
    }
  }, []);

  // Fetch Products
  const fetchProducts = useCallback(async () => {
    if (!platformContract) return;
    try {
      setLoading(true);
      const count = await platformContract.getProductCount();
      const productList = [];

      for (let i = 1; i <= count; i++) {
        try {
          const product = await platformContract.getProduct(i);
          if (product.active) {
            productList.push({
              id: Number(product.id),
              name: product.name,
              price: Number(ethers.formatUnits(product.price, 18)),
              stock: Number(product.stock),
              seller: product.seller,
            });
          }
        } catch (err) {
          // Product not active, skip
        }
      }

      setProducts(productList);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [platformContract]);

  // Buy Product
  const buyProduct = useCallback(
    async (productId, quantity) => {
      if (!tokenContract || !platformContract || !signer) {
        setError("Contract not initialized");
        return { success: false, error: "Contract not initialized" };
      }

      try {
        setLoading(true);
        setError(null);

        // Get product details
        const product = await platformContract.getProduct(productId);
        const totalPrice = ethers.getBigInt(product.price) * BigInt(quantity);

        // Approve token
        console.log("Approving token...");
        const approveTx = await tokenContract.approve(
          ECOMMERCE_PLATFORM_ADDRESS,
          totalPrice
        );
        await approveTx.wait();

        // Create order
        console.log("Creating order...");
        const orderTx = await platformContract.createOrder(
          productId,
          quantity
        );
        const receipt = await orderTx.wait();

        // Fetch updated balance and products
        await fetchBalance(tokenContract, signer);
        await fetchProducts();

        return {
          success: true,
          txHash: receipt.hash,
        };
      } catch (err) {
        setError(err.message);
        return {
          success: false,
          error: err.message,
        };
      } finally {
        setLoading(false);
      }
    },
    [tokenContract, platformContract, signer, fetchBalance, fetchProducts]
  );

  // Add Product (untuk seller)
  const addProduct = useCallback(
    async (name, price, stock) => {
      if (!platformContract) {
        setError("Contract not initialized");
        return { success: false, error: "Contract not initialized" };
      }

      try {
        setLoading(true);
        setError(null);

        const tx = await platformContract.addProduct(
          name,
          BigInt(price),
          BigInt(stock)
        );
        await tx.wait();

        await fetchProducts();

        return { success: true };
      } catch (err) {
        setError(err.message);
        return { success: false, error: err.message };
      } finally {
        setLoading(false);
      }
    },
    [platformContract, fetchProducts]
  );

  // Get User Orders
  const getUserOrders = useCallback(
    async (userAddress) => {
      if (!platformContract) return [];
      try {
        const orderIds = await platformContract.getUserOrders(userAddress);
        const orders = [];

        for (let id of orderIds) {
          const order = await platformContract.getOrder(id);
          orders.push({
            id: Number(order.orderId),
            buyer: order.buyer,
            productId: Number(order.productId),
            quantity: Number(order.quantity),
            totalPrice: ethers.formatUnits(order.totalPrice, 18),
            timestamp: new Date(Number(order.timestamp) * 1000),
            completed: order.completed,
          });
        }

        return orders;
      } catch (err) {
        setError(err.message);
        return [];
      }
    },
    [platformContract]
  );

  return {
    tokenContract,
    platformContract,
    balance,
    products,
    loading,
    error,
    fetchProducts,
    buyProduct,
    addProduct,
    getUserOrders,
  };
};