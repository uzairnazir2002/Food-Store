// src/components/AddToCart/CartContext.jsx
import React, { createContext, useContext, useState, useEffect } from "react";
import { parsePrice as parsePriceUtil } from "../../../../utils/price";

const CartContext = createContext();
export const useCart = () => useContext(CartContext);

export const CartProvider = ({ children }) => {
  
  // Load cart from localStorage if available
  const [cartItems, setCartItems] = useState(() => {
    const stored = localStorage.getItem("cartItems");
    return stored ? JSON.parse(stored) : [];
  });
  const [isCartOpen, setIsCartOpen] = useState(false);

  // Save cart to localStorage whenever cartItems changes
  useEffect(() => {
    localStorage.setItem("cartItems", JSON.stringify(cartItems));
  }, [cartItems]);

  const addToCart = (item, qtyArg) => {
    // allow passing quantity either as item.quantity or as second arg
    const qty = typeof qtyArg === 'number' ? qtyArg : (item && (item.quantity || item.qty)) || 1;
    setCartItems((prev) => {
      const exists = prev.find((i) => i.id === item.id);
      return exists
        ? prev.map((i) =>
            i.id === item.id ? { ...i, quantity: i.quantity + qty } : i
          )
        : [...prev, { ...item, quantity: qty }];
    });
    setIsCartOpen(true);
  };

  const removeFromCart = (id) =>
    setCartItems((prev) => prev.filter((i) => i.id !== id));

  const updateQuantity = (id, qty) =>
    setCartItems((prev) =>
      prev.map((i) =>
        i.id === id ? { ...i, quantity: Math.max(qty, 1) } : i
      )
    );

  const clearCart = () => setCartItems([]);

  const total = cartItems.reduce((sum, item) => {
    const price = item.newPrice != null ? parsePriceUtil(item.newPrice) : 0;
    return sum + item.quantity * price;
  }, 0);

  const totalItems = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <CartContext.Provider
      value={{
        cartItems,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        total,
        totalItems,
        isCartOpen,
        setIsCartOpen,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};
