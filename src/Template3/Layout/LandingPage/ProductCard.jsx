import React from "react";
import PropTypes from "prop-types";
import { FaHeart, FaRegHeart } from "react-icons/fa";

const tagIcons = {
  FRESH: <span className="text-green-500">🌱</span>,
  SWEET: <span className="text-pink-400">🍬</span>,
  HOT: <span className="text-red-500">🔥</span>,
  BESTSELLER: <span className="text-yellow-400">⭐</span>,
  LIMITED: <span className="text-blue-400">🏷️</span>,
};

const badgeColors = {
  NEW: "bg-blue-100 text-blue-700 border-blue-200",
  SALE: "bg-red-100 text-red-700 border-red-200",
  "OUT OF STOCK": "bg-gray-200 text-gray-600 border-gray-300",
};

const Stars = ({ value = 4.5, count = 0 }) => {
  const full = Math.floor(value);
  const half = value % 1 >= 0.5;
  return (
    <div className="flex items-center gap-1">
      {[...Array(5)].map((_, i) => (
        <svg
          key={i}
          className={`w-4 h-4 ${i < full ? 'text-yellow-400' : half && i === full ? 'text-yellow-300' : 'text-gray-300'}`}
          fill="currentColor"
          viewBox="0 0 20 20"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.175c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.38-2.455a1 1 0 00-1.175 0l-3.38 2.455c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.05 9.394c-.783-.57-.38-1.81.588-1.81h4.175a1 1 0 00.95-.69l1.286-3.967z" />
        </svg>
      ))}
      <span className="text-xs text-gray-500 ml-1">({count})</span>
    </div>
  );
};

export default function ProductCard({
  item,
  idx,
  wishlist,
  toggleWishlist,
  onAdd,
  onQuickView,
  addedId,
  navigate,
}) {
  // Badge logic (example: NEW, SALE, OUT OF STOCK)
  const badge = item.badge || null;
  return (
    <div
      id={`fp-card-${idx}`}
      className="bg-white shadow-lg rounded-3xl p-4 relative transition-transform duration-300 hover:scale-105 hover:shadow-2xl focus-within:scale-105 focus-within:shadow-2xl group"
      tabIndex={0}
      aria-label={`Featured product: ${item.title}`}
    >
      <div className="relative w-full h-48 sm:h-56 md:h-64 mb-4 overflow-hidden rounded-2xl">
        <img
          src={item.image}
          alt={item.title}
          loading="lazy"
          className="object-cover w-full h-full transition-transform duration-300 group-hover:scale-110 group-focus-within:scale-110 blur-sm bg-gray-100"
          style={{ filter: 'blur(0px)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent" />
        {/* Wishlist button */}
        <button
          className="absolute top-2 right-2 text-red-500 bg-white/80 rounded-full p-2 shadow hover:bg-pink-100 focus:outline-none focus:ring-2 focus:ring-pink-400 transition"
          onClick={() => toggleWishlist(item)}
          aria-label={wishlist.some((w) => w.id === item.id) ? 'Remove from wishlist' : 'Add to wishlist'}
        >
          {wishlist.some((w) => w.id === item.id) ? <FaHeart /> : <FaRegHeart />}
        </button>
        {/* Eye button navigates to product detail */}
        <button
          className="absolute top-2 left-2 bg-white/80 rounded-full p-2 shadow hover:bg-green-100 focus:outline-none focus:ring-2 focus:ring-green-400 transition"
          onClick={() => navigate(`/product/${item.id}`)}
          aria-label={`View details for ${item.title}`}
        >
          <svg className="w-5 h-5 text-green-700" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" /><path strokeLinecap="round" strokeLinejoin="round" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" /></svg>
        </button>
        {/* Badge */}
        {badge && (
          <span className={`absolute bottom-2 left-2 px-2 py-1 rounded-full text-xs font-bold border ${badgeColors[badge] || 'bg-gray-100 text-gray-700 border-gray-200'}`}>{badge}</span>
        )}
      </div>
      <h3 className="text-lg font-bold text-gray-900 truncate w-full" title={item.title}>{item.title}</h3>
      <p className="text-sm text-gray-600 line-clamp-2 mt-1">{item.description}</p>
      <div className="mt-2 flex items-center gap-2">
        <Stars value={item.rating} count={item.ratingCount} />
        <span className="text-xs text-gray-500">({item.ratingCount || 0})</span>
      </div>
      <div className="flex flex-wrap gap-2 mt-2">
        {(item.hotTags || []).slice(0,2).map((tag) => (
          <span key={tag} className="text-xs bg-green-50 text-green-700 px-2 py-1 rounded-full flex items-center gap-1 border border-green-100">
            {tagIcons[tag]} <span>{tag}</span>
          </span>
        ))}
      </div>
      <div className="flex flex-col xs:flex-row xs:items-center xs:justify-between gap-2 mt-4">
        <span className="text-green-700 font-extrabold text-lg xs:text-xl">${item.price}</span>
        {item.oldPrice && (
          <span className="text-xs text-red-500 line-through ml-2">${item.oldPrice}</span>
        )}
        <button
          className={`relative flex-1 xs:flex-none bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-full shadow-md transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-green-200 text-base flex items-center justify-center ${addedId === item.id ? 'opacity-60 cursor-not-allowed' : ''}`}
          onClick={onAdd}
          disabled={addedId === item.id}
          aria-label={addedId === item.id ? `Added ${item.title} to cart` : `Add ${item.title} to cart`}
        >
          {addedId === item.id ? (
            <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
          ) : null}
          {addedId === item.id ? "Added" : "Add to Cart"}
        </button>
        <button
          className="ml-2 text-green-700 underline text-xs hover:text-green-900 focus:outline-none"
          onClick={onQuickView}
          aria-label={`Quick view for ${item.title}`}
        >
          Quick View
        </button>
      </div>
    </div>
  );
}

ProductCard.propTypes = {
  item: PropTypes.object.isRequired,
  idx: PropTypes.number.isRequired,
  wishlist: PropTypes.array.isRequired,
  toggleWishlist: PropTypes.func.isRequired,
  onAdd: PropTypes.func.isRequired,
  onQuickView: PropTypes.func.isRequired,
  addedId: PropTypes.number,
  navigate: PropTypes.func.isRequired,
}; 