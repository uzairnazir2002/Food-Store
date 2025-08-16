import React, { useRef, useState } from "react";
import { iconItems, textItems } from "./data";

// Map textItems to iconItems if label matches, else fallback to emoji
const getIconForText = (text) => {
  const found = iconItems.find((item) =>
    text.toLowerCase().includes(item.label.toLowerCase().replace(/[^a-z0-9]/gi, "").slice(0, 8))
  );
  if (found) return <img src={found.iconUrl} alt="icon" className="w-6 h-6 object-contain" />;
  // fallback emoji
  const lower = text.toLowerCase();
  if (lower.includes("delivery")) return "🚚";
  if (lower.includes("discount") || lower.includes("off")) return "💸";
  if (lower.includes("energy")) return "⚡";
  if (lower.includes("milk")) return "🥛";
  if (lower.includes("veg")) return "🥦";
  if (lower.includes("nugget")) return "🍗";
  return "🛒";
};

const TextSlider = () => {
  // Duplicate items for seamless loop
  const repeatedText = [...textItems, ...textItems];
  const marqueeRef = useRef();
  const [modalText, setModalText] = useState(null);

  // Pause on hover handlers
  const handleMouseEnter = () => {
    if (marqueeRef.current) {
      marqueeRef.current.style.animationPlayState = "paused";
    }
  };
  const handleMouseLeave = () => {
    if (marqueeRef.current) {
      marqueeRef.current.style.animationPlayState = "running";
    }
  };

  // Click handler for each pill
  const handlePillClick = (text) => {
    setModalText(text);
  };

  // Keyboard accessibility for pills
  const handlePillKeyDown = (e, text) => {
    if (e.key === "Enter" || e.key === " ") {
      setModalText(text);
    }
  };

  // Modal close handler
  const closeModal = () => setModalText(null);

  return (
    <div
      className="relative w-full py-4 px-0 sm:px-2 bg-gradient-to-r from-cream via-white to-cream rounded-3xl shadow-2xl overflow-hidden"
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
    >
      {/* Glassmorphism overlay */}
      <div className="absolute inset-0 bg-gradient-to-br from-green-100 via-yellow-50 to-cream z-0 pointer-events-none rounded-3xl" />
      <div
        className="flex animate-marquee gap-10 sm:gap-16 md:gap-24 lg:gap-32 relative z-10"
        style={{ whiteSpace: "nowrap" }}
        ref={marqueeRef}
      >
        {repeatedText.map((text, i) => (
          <span
            key={i}
            className="text-base sm:text-lg md:text-xl font-semibold text-green-800 flex items-center gap-3 min-w-fit px-4 py-2 rounded-2xl bg-gradient-to-br from-green-100 via-yellow-50 to-cream/90 shadow-md hover:bg-green-50 hover:scale-105 transition-all duration-300 cursor-pointer border border-green-100/60"
            tabIndex={0}
            aria-label={text}
            onClick={() => handlePillClick(text)}
            onKeyDown={(e) => handlePillKeyDown(e, text)}
            role="button"
          >
            <span className="mr-1 flex-shrink-0">{getIconForText(text)}</span>
            <span className="drop-shadow-lg tracking-tight">{text}</span>
          </span>
        ))}
      </div>
      {/* Modal for promo info */}
      {modalText && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40">
          <div className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-2xl p-8 max-w-xs sm:max-w-md w-[90vw] flex flex-col items-center relative animate-slider-fade-in border border-green-100">
            <button
              className="absolute top-3 right-3 bg-gray-100 hover:bg-gray-200 rounded-full p-2 text-gray-600"
              onClick={closeModal}
              aria-label="Close promo info"
              autoFocus
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
            <div className="text-3xl mb-4">🎉</div>
            <div className="text-lg sm:text-xl font-bold text-green-800 text-center mb-2 drop-shadow-lg">{modalText}</div>
            <div className="text-sm text-gray-600 text-center">Enjoy this special offer or news!</div>
          </div>
          <style>{`
            .animate-slider-fade-in { animation: sliderFadeIn 0.7s cubic-bezier(.39,.575,.565,1) both; }
            @keyframes sliderFadeIn { 0%{opacity:0;transform:translateY(30px) scale(0.98);} 100%{opacity:1;transform:translateY(0) scale(1);} }
          `}</style>
        </div>
      )}
      {/* Keyframes with Tailwind-compatible class */}
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 18s linear infinite;
        }
      `}</style>
    </div>
  );
};

export default TextSlider;
