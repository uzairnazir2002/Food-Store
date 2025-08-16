// src/components/AddToCart/CartSidebar.jsx
import React from "react";
import { X, Trash2, ShoppingCart, Minus, Plus, ShoppingBag } from "lucide-react";
import { useCart } from "./CartContext";
import { useNavigate } from "react-router-dom";
import { useLocation } from "react-router-dom";
import { useEffect } from "react";
const CartSidebar = () => {

    const location = useLocation();
 

  useEffect(() => {
    // Close cart on route change
    if (isCartOpen) setIsCartOpen(false);
  }, [location.pathname]);
  const navigate = useNavigate();
  const {
    cartItems,
    removeFromCart,
    updateQuantity,
    total,
    clearCart,
    totalItems,
    isCartOpen,
    setIsCartOpen,
  } = useCart();

  return (
    <>
      {isCartOpen && (
        <div
          className="fixed inset-0 bg-black/50 z-40 backdrop-blur-sm"
          onClick={() => setIsCartOpen(false)}
        />
      )}
      <div
        className={`fixed top-0 right-0 w-full sm:w-80 h-full bg-white z-50 shadow-2xl transform transition-transform duration-300 ease-in-out rounded-none sm:rounded-l-2xl overflow-hidden flex flex-col ${
          isCartOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex justify-between items-center p-4 sm:p-5 border-b bg-gradient-to-r from-green-100 to-white shadow-sm">
          <h2 className="text-base sm:text-lg font-bold text-green-700 flex items-center gap-2">
            <ShoppingCart className="text-green-600" size={20} />
            Cart <span className="text-xs sm:text-sm text-gray-500">({totalItems})</span>
          </h2>
          <button onClick={() => setIsCartOpen(false)} className="text-gray-600 hover:text-black" aria-label="Close cart" type="button" style={{ minWidth: 36, minHeight: 36 }}>
            <X size={20} />
          </button>
        </div>
        <div className="p-3 sm:p-4 overflow-y-auto flex-1 space-y-4 bg-white">
          {cartItems.length === 0 ? (
            <div className="text-center text-gray-400 mt-16">
              <ShoppingBag className="mx-auto mb-4" size={48} />
              <p className="text-sm">Your cart is empty.</p>
            </div>
          ) : (
            cartItems.map((item) => (
              <div key={item.id} className="flex items-center gap-3 sm:gap-4 border-b pb-3">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-14 h-14 sm:w-16 sm:h-16 object-cover rounded-lg border shadow-sm"
                />
                <div className="flex-1">
                  <h4 className="font-semibold text-xs sm:text-sm truncate">{item.title}</h4>
                  <p className="text-xs text-gray-500">{item.category}</p>
                  <div className="flex justify-between items-center mt-2">
                    <span className="text-green-600 font-semibold text-xs sm:text-sm">{item.newPrice}</span>
                    <div className="flex items-center gap-1">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="p-1 bg-gray-200 hover:bg-gray-300 rounded"
                        style={{ minWidth: 28, minHeight: 28 }}
                      >
                        <Minus size={14} />
                      </button>
                      <span className="text-xs sm:text-sm font-medium">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="p-1 bg-gray-200 hover:bg-gray-300 rounded"
                        style={{ minWidth: 28, minHeight: 28 }}
                      >
                        <Plus size={14} />
                      </button>
                    </div>
                  </div>
                </div>
                <button onClick={() => removeFromCart(item.id)} className="text-red-500 hover:text-red-600" aria-label={`Remove ${item.title} from cart`} type="button" style={{ minWidth: 32, minHeight: 32 }}>
                  <Trash2 size={16} />
                </button>
              </div>
            ))
          )}
        </div>
        {cartItems.length > 0 && (
          <div className="p-3 sm:p-4 border-t bg-white space-y-3 shadow-inner">
            <div className="flex justify-between font-semibold text-xs sm:text-sm">
              <span>Total:</span>
              <span className="text-green-700">${total.toFixed(2)}</span>
            </div>
            <button onClick={clearCart} className="w-full py-2 text-xs sm:text-sm bg-red-500 text-white rounded-lg hover:bg-red-600 shadow" aria-label="Clear cart" type="button">
              <Trash2 className="inline mr-2" size={16} />
              Clear Cart
            </button>
            <button
              onClick={() => navigate("/checkout")}
              className="w-full py-2 text-xs sm:text-sm bg-green-600 text-white rounded-lg hover:bg-green-700 shadow"
              aria-label="Proceed to checkout"
              type="button"
            >
              <ShoppingBag className="inline mr-2" size={16} />
              Checkout
            </button>
          </div>
        )}
      </div>
    </>
  );
};

export default CartSidebar;
