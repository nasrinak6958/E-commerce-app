import React, { createContext, ReactNode, useContext, useState } from 'react';

interface CartContextType {
  cart: any[];
  orders: any[];
  isLoggedIn: boolean;
  addToCart: (product: any) => void;
  removeFromCart: (productId: string) => void;
  clearCart: () => void; // 🚀 Add this line
  addToOrders: (newOrder: any) => void;
  loginUser: () => void;
  logoutUser: () => void;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const CartProvider = ({ children }: { children: ReactNode }) => {
  const [cart, setCart] = useState<any[]>([]);
  const [orders, setOrders] = useState<any[]>([]);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  const addToCart = (product: any) => {
    if (!isLoggedIn) {
      alert("Please login first!");
      return;
    }
    setCart((prevCart) => [...prevCart, product]);
  };

  const removeFromCart = (productId: string) => {
    setCart((prevCart) => prevCart.filter((item: any) => item.id !== productId));
  };

  // 🚀 Add this function to empty the cart after payment
  const clearCart = () => {
    setCart([]);
  };

  const addToOrders = (newOrder: any) => {
    setOrders((prevOrders) => [newOrder, ...prevOrders]);
  };

  const loginUser = () => setIsLoggedIn(true);
  const logoutUser = () => setIsLoggedIn(false);

  return (
    <CartContext.Provider
      value={{
        cart,
        orders,
        isLoggedIn,
        addToCart,
        removeFromCart,
        clearCart, // 🚀 Add this here
        addToOrders,
        loginUser,
        logoutUser,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) throw new Error('useCart must be used within a CartProvider');
  return context;
};