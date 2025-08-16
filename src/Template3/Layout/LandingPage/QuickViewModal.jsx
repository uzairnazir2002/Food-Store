import React, { useEffect, useRef } from "react";
import PropTypes from "prop-types";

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

export default function QuickViewModal({ quickView, closeQuickView, handleAdd, addedId }) {
  const modalRef = useRef();
  useEffect(() => {
    if (modalRef.current) {
      modalRef.current.focus();
    }
    const handleKeyDown = (e) => {
      if (e.key === "Escape") closeQuickView();
      // Trap focus
      if (e.key === "Tab") {
        const focusable = modalRef.current.querySelectorAll(
          'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
        );
        const first = focusable[0];
        const last = focusable[focusable.length - 1];
        if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        } else if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        }
      }
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [closeQuickView]);

  if (!quickView) return null;
  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50" role="dialog" aria-modal="true">
      <div
        className="bg-white rounded-2xl p-8 w-[92vw] max-w-md relative shadow-2xl flex flex-col items-center animate-slider-fade-in outline-none"
        ref={modalRef}
        tabIndex={-1}
      >
        <button
          className="absolute top-3 right-3 bg-gray-100 hover:bg-gray-200 rounded-full p-2 text-gray-600"
          onClick={closeQuickView}
          aria-label="Close Quick View"
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
        </button>
        <img
          src={quickView.image}
          alt={quickView.title}
          className="w-40 h-40 object-cover rounded-xl shadow mb-4"
        />
        <h2 className="text-2xl font-extrabold text-green-700 mb-2 text-center">{quickView.title}</h2>
        <div className="flex items-center gap-2 mb-2">
          <span className="text-green-700 font-bold text-lg">${quickView.price}</span>
          <Stars value={quickView.rating} count={quickView.ratingCount} />
        </div>
        <p className="text-gray-700 text-center mb-4">{quickView.description}</p>
        <button
          className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-full shadow-md transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-green-200 text-base flex items-center justify-center"
          onClick={(e) => { handleAdd(quickView, e, 0); closeQuickView(); }}
          disabled={addedId === quickView.id}
          aria-label={addedId === quickView.id ? `Added ${quickView.title} to cart` : `Add ${quickView.title} to cart`}
        >
          {addedId === quickView.id ? (
            <svg className="w-5 h-5 mr-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
          ) : null}
          {addedId === quickView.id ? "Added" : "Add to Cart"}
        </button>
      </div>
    </div>
  );
}

QuickViewModal.propTypes = {
  quickView: PropTypes.object,
  closeQuickView: PropTypes.func.isRequired,
  handleAdd: PropTypes.func.isRequired,
  addedId: PropTypes.number,
}; 