"use client";
import React, { createContext, useState, ReactNode, useEffect } from "react";
import { productsData } from "@/data";
// Interfaces
interface ChildrenProp {
  children: ReactNode;
}

export interface Product {
  id: number;
  brand: string;
  price: string;
  cat: string;
  title: string;
  desc: string;
  img: string;
}

interface User {
  id: number;
  name: string;
  email: string;
  // Add more fields based on your API response
}

interface ContextProp {
  authUser: User | null;
  setAuthUser: (user: User | null) => void;

  products: Product[];
  setProducts: (products: Product[]) => void;

  getAllProducts: () => void;

  productCategory: string[];
  setProductCategory: (categories: string[]) => void;

  cartItems: Record<string, number>;
  setCartItems: (items: Record<string, number>) => void;

  getCartCount: () => number;
  addToCart: (id: string) => void;
}

// Initial context values
const contextInitialValues: ContextProp = {
  authUser: null,
  setAuthUser: () => {},

  products: [],
  setProducts: () => {},

  getAllProducts: () => {},

  productCategory: [],
  setProductCategory: () => {},

  cartItems: {},
  setCartItems: () => {},

  getCartCount: () => 0,
  addToCart: () => {},
};

export const ShopContext = createContext<ContextProp>(contextInitialValues);

// Provider
const ShopContextProvider = ({ children }: ChildrenProp) => {
  const [authUser, setAuthUser] = useState<User | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [productCategory, setProductCategory] = useState<string[]>([]);
  const [cartItems, setCartItems] = useState<Record<string, number>>({});

  const getAllProducts = () => {
    // Simulate product fetching logic
    console.log("Fetching all products...");
    // You can later fetch from API and update with setProducts()
  };

  const getCartCount = () => {
    return Object.values(cartItems).reduce((acc, curr) => acc + curr, 0);
  };

  const addToCart = (id: string) => {
    setCartItems((prev) => ({
      ...prev,
      [id]: (prev[id] || 0) + 1,
    }));
  };
  useEffect(() => {
    setProducts(productsData );
  }, []);

  const value: ContextProp = {
    authUser,
    setAuthUser,
    products,
    setProducts,
    getAllProducts,
    productCategory,
    setProductCategory,
    cartItems,
    setCartItems,
    getCartCount,
    addToCart,
  };

  return <ShopContext.Provider value={value}>{children}</ShopContext.Provider>;
};

export default ShopContextProvider;
