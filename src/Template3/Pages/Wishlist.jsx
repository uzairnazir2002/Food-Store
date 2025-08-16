import React, { useState } from "react";
import { formatPrice as formatPriceUtil } from "../../utils/price";
import { useWishlist } from "../Layout/LandingPage/AddToCart/WishlistContext";
import { useCart } from "../Layout/LandingPage/AddToCart/CartContext";
import {
  X,
  Heart as HeartIcon,
  ShoppingCart,
  ArrowLeft,
  Share2,
  Loader2,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import { toast } from "react-hot-toast";

const Wishlist = () => {
  const { wishlist, toggleWishlist, clearWishlist } = useWishlist();
  const { addToCart } = useCart();
  const [loadingItems, setLoadingItems] = useState({}); // per product loading
  const [globalLoading, setGlobalLoading] = useState(false); // for "Add All"
  const [clearLoading, setClearLoading] = useState(false); // for Clear All
  const [selectedProducts, setSelectedProducts] = useState([]);
  const [lastClearedItems, setLastClearedItems] = useState(null); // for undo functionality
  const navigate = useNavigate();

  // Use shared price util
  const formatPrice = formatPriceUtil;

  // Add one product to cart
  const handleAddToCart = async (product) => {
    try {
      setLoadingItems((prev) => ({ ...prev, [product.id]: true }));
      await addToCart(product);
      toast.success(`${product.title} added to cart`);
    } catch (error) {
      toast.error("Failed to add item to cart");
    } finally {
      setLoadingItems((prev) => ({ ...prev, [product.id]: false }));
    }
  };

  // Add all to cart
  const handleAddAllToCart = async () => {
    if (wishlist.length === 0) return;
    setGlobalLoading(true);

    try {
      for (const product of wishlist) {
        await addToCart(product);
      }
      toast.success(`${wishlist.length} items added to cart`);
    } catch (error) {
      toast.error("Failed to add some items to cart");
    } finally {
      setGlobalLoading(false);
    }
  };

  // Share wishlist link
  const handleShareWishlist = async () => {
    const wishlistLink = `${window.location.origin}${window.location.pathname}`;
    const shareData = {
      title: 'My Wishlist',
      text: `Check out my wishlist! (${wishlist.length} items)`,
      url: wishlistLink
    };

    try {
      if (navigator.share) {
        // Use native sharing if available
        await navigator.share(shareData);
        toast.success("Shared successfully!");
      } else {
        // Fallback to clipboard
        await navigator.clipboard.writeText(wishlistLink);
        toast.success("Wishlist link copied to clipboard!");
      }
    } catch (error) {
      console.error('Share failed:', error);
      // Final fallback
      try {
        const tempInput = document.createElement('input');
        tempInput.value = wishlistLink;
        document.body.appendChild(tempInput);
        tempInput.select();
        document.execCommand('copy');
        document.body.removeChild(tempInput);
        toast.success("Wishlist link copied to clipboard!");
      } catch (err) {
        toast.error("Failed to share wishlist");
      }
    }
  };

  // Handle clear all items
  const handleClearAll = () => {
    if (wishlist.length === 0) return;

    if (window.confirm('Are you sure you want to clear all items from your wishlist?')) {
      try {
        setClearLoading(true);
        // Store current items for potential undo
        const itemsToRestore = [...wishlist];
        
        // Clear all items one by one to ensure proper state updates
        wishlist.forEach(item => {
          toggleWishlist(item);
        });
        
        setSelectedProducts([]); // Clear selected products
        
        // Show toast with undo button
        toast((t) => (
          <div className="flex items-center gap-4">
            <span>Wishlist cleared</span>
            <button
              onClick={() => {
                itemsToRestore.forEach(item => toggleWishlist(item));
                toast.success("Wishlist restored!");
                toast.dismiss(t.id);
              }}
              className="bg-white text-green-600 px-2 py-1 rounded text-sm font-medium hover:bg-green-50"
            >
              Undo
            </button>
          </div>
        ), { duration: 5000 });
      } catch (error) {
        toast.error("Failed to clear wishlist");
        console.error('Clear wishlist error:', error);
      } finally {
        setClearLoading(false);
      }
    }
  };

  // Select/Deselect product
  const toggleSelectProduct = (productId) => {
    setSelectedProducts((prev) =>
      prev.includes(productId)
        ? prev.filter((id) => id !== productId)
        : [...prev, productId]
    );
  };

  // Remove selected items
  const handleRemoveSelected = () => {
    selectedProducts.forEach((id) => {
      const product = wishlist.find((item) => item.id === id);
      if (product) toggleWishlist(product);
    });
    setSelectedProducts([]);
    toast.success("Selected items removed");
  };

  return (
    <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-8">
      {/* Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6 sm:mb-8">
        <button
          onClick={() => navigate(-1)}
          className="flex items-center gap-2 text-green-700 hover:text-green-800 transition-colors active:scale-95"
        >
          <ArrowLeft size={20} />
          <span className="font-medium">Back</span>
        </button>

        <div className="flex flex-wrap items-center gap-2 sm:gap-4">
          {wishlist.length > 0 && (
            <>
              <button
                onClick={(e) => { e.stopPropagation(); handleShareWishlist(); }}
                className="flex items-center gap-1 text-gray-600 hover:text-green-700 transition-colors p-2 rounded-lg hover:bg-green-50 active:scale-95"
                title="Share Wishlist"
              >
                <Share2 size={18} />
                <span className="text-sm font-medium hidden sm:inline">
                  Share
                </span>
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); handleClearAll(); }}
                disabled={clearLoading}
                className="flex items-center gap-1 text-gray-600 hover:text-red-500 transition-all p-2 rounded-lg hover:bg-red-50 active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed"
                title="Clear Wishlist"
              >
                {clearLoading ? (
                  <Loader2 className="animate-spin" size={18} />
                ) : (
                  <X size={18} />
                )}
                <span className="text-sm font-medium hidden sm:inline">
                  Clear All
                </span>
              </button>
            </>
          )}
        </div>
      </div>

      {/* Title */}
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <h1 className="text-2xl sm:text-3xl font-bold text-gray-800 flex items-center gap-3">
          <HeartIcon className="text-red-500" size={28} />
          My Wishlist
          {wishlist.length > 0 && (
            <span className="text-gray-500 text-lg font-normal">
              ({wishlist.length} {wishlist.length === 1 ? "item" : "items"})
            </span>
          )}
        </h1>

        {wishlist.length > 0 && (
          <button
            onClick={handleAddAllToCart}
            disabled={globalLoading}
            className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg flex items-center gap-2 transition-all duration-200 disabled:opacity-70 active:scale-95 shadow-sm"
          >
            {globalLoading ? (
              <Loader2 className="animate-spin" size={18} />
            ) : (
              <ShoppingCart size={18} />
            )}
            <span className="hidden sm:inline">Add All to Cart</span>
          </button>
        )}
      </div>

      {/* Selected Items Bar */}
      {selectedProducts.length > 0 && (
        <div className="bg-green-50 border border-green-100 rounded-lg p-3 mb-6 flex flex-wrap items-center justify-between animate-fadeIn shadow-sm gap-3">
          <span className="text-green-800 font-medium">
            {selectedProducts.length}{" "}
            {selectedProducts.length === 1 ? "item" : "items"} selected
          </span>
          <button
            onClick={handleRemoveSelected}
            className="text-red-500 hover:text-red-700 flex items-center gap-1 text-sm font-medium hover:bg-red-50 px-2 py-1 rounded transition-colors active:scale-95"
          >
            <X size={16} />
            Remove Selected
          </button>
        </div>
      )}

      {/* Empty State */}
      {wishlist.length === 0 ? (
        <div className="text-center py-16 bg-white rounded-xl shadow-sm border border-gray-100">
          <HeartIcon
            className="mx-auto mb-4 text-gray-300 animate-pulse"
            size={64}
          />
          <h3 className="text-xl font-medium text-gray-700 mb-2">
            Your wishlist is empty
          </h3>
          <p className="text-gray-500 mb-6 max-w-md mx-auto px-4">
            Save your favorite items here to easily find them later
          </p>
          <button
            onClick={() => navigate("/products")}
            className="bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-medium transition-colors active:scale-95 shadow-sm"
          >
            Browse Products
          </button>
        </div>
      ) : (
        /* Wishlist Grid */
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
          {wishlist.map((product) => (
            <div
              key={product.id}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => { if (e.key === 'Enter') navigate(`/product/${product.id}`); }}
              className={`bg-white rounded-xl shadow-sm p-3 sm:p-4 hover:shadow-md transition-all relative border ${
                selectedProducts.includes(product.id)
                  ? "border-green-400 ring-1 ring-green-200"
                  : "border-gray-100"
              } transform hover:-translate-y-1 duration-200 focus:outline-none focus:ring-2 focus:ring-green-200`}
            >
              {/* Action Buttons */}
              <div className="absolute top-3 right-3 flex gap-2">
                <button
                  onClick={(e) => { e.stopPropagation(); toggleWishlist(product); }}
                  className="p-1.5 bg-white rounded-full shadow-sm hover:bg-red-50 hover:text-red-500 transition-colors"
                  aria-label="Remove from wishlist"
                >
                  <X
                    size={18}
                    className="text-gray-500 hover:text-red-500"
                  />
                </button>
                <button
                  onClick={(e) => { e.stopPropagation(); toggleSelectProduct(product.id); }}
                  className={`p-1.5 rounded-full shadow-sm transition-colors ${
                    selectedProducts.includes(product.id)
                      ? "bg-green-100 text-green-700"
                      : "bg-white hover:bg-gray-100"
                  }`}
                  aria-label={
                    selectedProducts.includes(product.id)
                      ? "Deselect item"
                      : "Select item"
                  }
                >
                  {selectedProducts.includes(product.id) ? (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <polyline points="9 11 12 14 22 4"></polyline>
                    </svg>
                  ) : (
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="18"
                      height="18"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    >
                      <rect
                        x="3"
                        y="3"
                        width="18"
                        height="18"
                        rx="2"
                        ry="2"
                      ></rect>
                    </svg>
                  )}
                </button>
              </div>

              {/* Product Image */}
                <div
                className="cursor-pointer"
                onClick={() => navigate(`/product/${product.id}`)}
              >
                <div className="relative pb-[100%] mb-4 rounded-lg overflow-hidden bg-gray-100 group">
                  <img
                    src={product.image}
                    alt={product.title}
                    loading="lazy"
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-300 group-hover:scale-110"
                  />
                  {product.discount && (
                    <span className="absolute top-2 left-2 bg-red-500 text-white px-2 py-0.5 rounded-full text-xs font-bold shadow-sm">
                      {product.discount}
                    </span>
                  )}
                </div>

                {/* Product Info */}
                <h3 className="text-base font-semibold text-gray-800 line-clamp-2 mb-1">
                  {product.title}
                </h3>
                <p className="text-xs text-gray-500 mb-2 capitalize">
                  {product.category}
                </p>
                <div className="flex flex-wrap items-center gap-2">
                  {product.oldPrice && (
                    <span className="line-through text-gray-400 text-sm">
                      {product.oldPrice}
                    </span>
                  )}
                  <span className="text-green-600 font-bold">
                    {formatPrice(product.newPrice)}
                  </span>
                </div>
              </div>

              {/* Add to Cart */}
              <button
                onClick={(e) => { e.stopPropagation(); handleAddToCart(product); }}
                disabled={loadingItems[product.id]}
                className="w-full mt-4 bg-green-100 hover:bg-green-200 text-green-700 px-4 py-2 rounded-lg flex items-center justify-center gap-2 transition-all disabled:opacity-70"
              >
                {loadingItems[product.id] ? (
                  <Loader2 className="animate-spin" size={16} />
                ) : (
                  <ShoppingCart size={16} />
                )}
                <span className="font-medium">Add to Cart</span>
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Wishlist;
