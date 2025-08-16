import React, { useState, useEffect, useRef } from "react";

const images = [
  {
    imgURL: "https://woodmart.xtemos.com/vegetables/wp-content/uploads/sites/20/2024/02/vg-slider-1-opt.jpg",
    imgAlt: "img-1",
    title: "Fresh Organic Vegetables",
    subtitle: "Straight from the farm"
  },
  {
    imgURL: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQxuc2_mSe8umgY1U3d8c8PoBsoLxZvWrGgoQ&s",
    imgAlt: "img-2",
    title: "Weekly Health Picks",
    subtitle: "Eat clean, live green"
  },
  {
    imgURL: "https://woodmart.xtemos.com/vegetables/wp-content/uploads/sites/20/2024/02/vg-slider-4-opt.jpg",
    imgAlt: "img-3",
    title: "Juicy Fruits & Fresh Herbs",
    subtitle: "Nature’s vibrant flavors"
  },
  {
    imgURL: "https://woodmart.xtemos.com/vegetables/wp-content/uploads/sites/20/2024/02/vg-slider-3-opt.jpg",
    imgAlt: "img-4",
    title: "Farm to Table Goodness",
    subtitle: "Delivered fresh daily"
  }
];

// Animated SVG icon (floating fruit example)
const FloatingFruit = ({ className, style }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} style={style} aria-hidden="true">
    <circle cx="24" cy="24" r="20" fill="#FDE68A" filter="url(#glow)" />
    <ellipse cx="24" cy="24" rx="12" ry="16" fill="#34D399" filter="url(#glow)" />
    <ellipse cx="24" cy="20" rx="6" ry="8" fill="#F59E42" filter="url(#glow)" />
    <defs>
      <filter id="glow" x="-50%" y="-50%" width="200%" height="200%">
        <feGaussianBlur stdDeviation="2.5" result="coloredBlur" />
        <feMerge>
          <feMergeNode in="coloredBlur" />
          <feMergeNode in="SourceGraphic" />
        </feMerge>
      </filter>
    </defs>
  </svg>
);

// Simple star rating
const Stars = ({ count = 5, value = 4 }) => (
  <div className="flex items-center justify-center gap-0.5 mt-2 mb-1">
    {[...Array(count)].map((_, i) => (
      <svg key={i} className={`w-4 h-4 drop-shadow-star ${i < value ? 'text-yellow-400' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.175c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.38-2.455a1 1 0 00-1.175 0l-3.38 2.455c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.05 9.394c-.783-.57-.38-1.81.588-1.81h4.175a1 1 0 00.95-.69l1.286-3.967z"/></svg>
    ))}
  </div>
);

const BADGES = ["Hot", "New"];

const CustomSlider = () => {
  const [activeIndex, setActiveIndex] = useState(0);
  const [slideDone, setSlideDone] = useState(true);
  const [timeID, setTimeID] = useState(null);
  const touchStartX = useRef(null);
  const touchEndX = useRef(null);
  const parallaxRef = useRef(null);

  useEffect(() => {
    if (slideDone) {
      setSlideDone(false);
      const id = setTimeout(() => {
        slideNext();
        setSlideDone(true);
      }, 5000);
      setTimeID(id);
    }
    return () => clearTimeout(timeID);
  }, [slideDone]);

  const slideNext = () => {
    setActiveIndex((val) => (val >= images.length - 1 ? 0 : val + 1));
  };

  const slidePrev = () => {
    setActiveIndex((val) => (val <= 0 ? images.length - 1 : val - 1));
  };

  const AutoPlayStop = () => {
    clearTimeout(timeID);
    setSlideDone(false);
  };

  const AutoPlayStart = () => {
    setSlideDone(true);
  };

  // Swipe gesture handlers
  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX;
  };
  const handleTouchMove = (e) => {
    touchEndX.current = e.touches[0].clientX;
  };
  const handleTouchEnd = () => {
    if (touchStartX.current !== null && touchEndX.current !== null) {
      const diff = touchStartX.current - touchEndX.current;
      if (Math.abs(diff) > 40) {
        if (diff > 0) {
          slideNext();
        } else {
          slidePrev();
        }
      }
    }
    touchStartX.current = null;
    touchEndX.current = null;
  };

  // Parallax effect handler
  const handleParallax = (e) => {
    if (!parallaxRef.current) return;
    const rect = parallaxRef.current.getBoundingClientRect();
    let x, y;
    if (e.type.startsWith('touch')) {
      const touch = e.touches[0] || e.changedTouches[0];
      x = (touch.clientX - rect.left) / rect.width;
      y = (touch.clientY - rect.top) / rect.height;
    } else {
      x = e.nativeEvent.offsetX / rect.width;
      y = e.nativeEvent.offsetY / rect.height;
    }
    const moveX = (x - 0.5) * 18; // px
    const moveY = (y - 0.5) * 18; // px
    parallaxRef.current.style.transform = `scale(1.08) translate(${moveX}px, ${moveY}px)`;
  };
  const resetParallax = () => {
    if (!parallaxRef.current) return;
    parallaxRef.current.style.transform = '';
  };

  return (
    <div
      className="relative w-full h-[28vh] xs:h-[32vh] sm:h-[40vh] md:h-[48vh] lg:h-[62vh] flex items-center justify-center overflow-hidden"
      onMouseEnter={AutoPlayStop}
      onMouseLeave={AutoPlayStart}
      aria-label="Main slider"
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Animated floating SVG icons */}
      <FloatingFruit className="absolute left-6 top-6 w-12 h-12 animate-float-slow opacity-70 z-0 pointer-events-none drop-glow" style={{ animationDelay: '0s' }} />
      <FloatingFruit className="absolute right-10 top-1/2 w-10 h-10 animate-float-medium opacity-50 z-0 pointer-events-none drop-glow" style={{ animationDelay: '1.5s' }} />
      <FloatingFruit className="absolute left-1/3 bottom-6 w-16 h-16 animate-float-fast opacity-40 z-0 pointer-events-none drop-glow" style={{ animationDelay: '2.5s' }} />
      {/* Slides */}
      <div
        className="flex transition-transform duration-700 ease-in-out h-full w-full relative z-10"
        style={{ transform: `translateX(-${activeIndex * 100}%)` }}
      >
        {images.map((image, index) => (
          <div
            className="relative min-w-full h-full flex items-center justify-center"
            key={index}
            onMouseMove={handleParallax}
            onMouseLeave={resetParallax}
            onTouchMove={handleParallax}
            onTouchEnd={resetParallax}
          >
            {/* Image with parallax ref */}
            <img
              ref={index === activeIndex ? parallaxRef : null}
              src={image.imgURL}
              alt={image.imgAlt}
              className="w-full h-full object-cover scale-105 transition-transform duration-700"
              draggable="false"
            />
            {/* Multi-color dreamy gradient overlay */}
            <div className="absolute inset-0 bg-gradient-to-b from-green-200/40 via-yellow-100/30 to-cream/40 z-20 pointer-events-none" />
            {/* Semi-transparent dark overlay for contrast */}
            <div className="absolute inset-0 bg-black/20 md:bg-black/10 z-30 transition-all duration-500 pointer-events-none" />
            {/* Glassy content card, centered and smaller on mobile */}
            <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 bg-white/95 backdrop-blur-sm border border-green-200 shadow-2xl rounded-xl sm:rounded-2xl px-3 py-3 xs:px-4 xs:py-4 sm:px-8 sm:py-8 max-w-[90vw] xs:max-w-xs sm:max-w-md md:max-w-lg lg:max-w-xl flex flex-col items-center z-40 animate-slider-fade-in scale-100 animate-scale-up">
              {/* Badges and stars on every slide */}
              <div className="flex items-center gap-2 mb-2">
                {BADGES.map((badge, i) => (
                  <span key={i} className={`px-2 py-0.5 rounded-full text-xs font-bold shadow bg-gradient-to-r from-pink-400 via-yellow-300 to-green-300 text-white animate-bounce drop-shadow-badge`}>{badge}</span>
                ))}
                <Stars value={5} />
              </div>
              <h2 className="text-gray-900 text-lg xs:text-xl sm:text-2xl md:text-3xl lg:text-4xl font-extrabold drop-shadow-md mb-2 tracking-tight text-center">
                {image.title}
              </h2>
              {image.subtitle && (
                <p className="mt-1 text-green-800 text-xs xs:text-sm sm:text-base md:text-lg font-semibold drop-shadow-md mb-4 text-center">
                  {image.subtitle}
                </p>
              )}
              <a
                href="/product"
                className="mt-2 inline-block bg-gradient-to-r from-green-400 via-yellow-200 to-cream hover:from-green-500 hover:to-yellow-300 text-gray-900 font-bold py-2 px-6 rounded-full shadow-lg text-sm xs:text-base sm:text-lg transition-all duration-300 animate-pulse-btn"
                style={{ boxShadow: '0 4px 24px 0 rgba(60,179,113,0.15)' }}
              >
                Shop Now
              </a>
            </div>
          </div>
        ))}
      </div>
      {/* Dot indicators */}
      <div className="absolute bottom-2 xs:bottom-3 sm:bottom-5 left-1/2 transform -translate-x-1/2 flex gap-2 xs:gap-3 sm:gap-4 z-30">
        {images.map((_, index) => (
          <button
            key={index}
            className={`w-2.5 h-2.5 xs:w-3.5 xs:h-3.5 sm:w-4 sm:h-4 rounded-full border border-green-300 shadow-sm transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-green-400 ${
              activeIndex === index ? "bg-green-400 scale-110" : "bg-white/60"
            }`}
            style={{ minWidth: 10, minHeight: 10 }}
            onClick={(e) => {
              e.preventDefault();
              setActiveIndex(index);
            }}
            aria-label={`Go to slide ${index + 1}`}
            type="button"
          ></button>
        ))}
      </div>
      {/* Arrows - always visible, inside the slider, vertically centered, never outside */}
      <button
        className="flex absolute right-2 top-1/2 -translate-y-1/2 text-green-700 text-lg xs:text-xl sm:text-2xl p-1.5 xs:p-2.5 bg-white/90 hover:bg-green-400/90 hover:text-white rounded-full shadow-lg z-40 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-green-400 border border-green-200"
        style={{ transform: 'translateY(-50%)' }}
        onClick={(e) => {
          e.preventDefault();
          slideNext();
        }}
        aria-label="Next slide"
        type="button"
      >
        ❯
      </button>
      <button
        className="flex absolute left-2 top-1/2 -translate-y-1/2 text-green-700 text-lg xs:text-xl sm:text-2xl p-1.5 xs:p-2.5 bg-white/90 hover:bg-green-400/90 hover:text-white rounded-full shadow-lg z-40 transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-green-400 border border-green-200"
        style={{ transform: 'translateY(-50%)' }}
        onClick={(e) => {
          e.preventDefault();
          slidePrev();
        }}
        aria-label="Previous slide"
        type="button"
      >
        ❮
      </button>
      {/* Animations for fade-in/slide-in and floating icons */}
      <style>{`
        .animate-slider-fade-in { animation: sliderFadeIn 0.7s cubic-bezier(.39,.575,.565,1) both; }
        @keyframes sliderFadeIn { 0%{opacity:0;transform:translateY(30px) scale(0.98);} 100%{opacity:1;transform:translateY(0) scale(1);} }
        .animate-scale-up { animation: scaleUp 0.7s cubic-bezier(.39,.575,.565,1) both; }
        @keyframes scaleUp { 0%{transform:scale(0.97);} 100%{transform:scale(1);} }
        @keyframes float-slow { 0%,100%{transform:translateY(0);} 50%{transform:translateY(-18px);} }
        @keyframes float-medium { 0%,100%{transform:translateY(0);} 50%{transform:translateY(-12px);} }
        @keyframes float-fast { 0%,100%{transform:translateY(0);} 50%{transform:translateY(-24px);} }
        .animate-float-slow { animation: float-slow 6s ease-in-out infinite; }
        .animate-float-medium { animation: float-medium 4s ease-in-out infinite; }
        .animate-float-fast { animation: float-fast 3s ease-in-out infinite; }
        .animate-bounce { animation: bounce 1.2s infinite alternate; }
        .drop-glow { filter: drop-shadow(0 0 12px #fbbf24) drop-shadow(0 0 8px #6ee7b7); }
        .drop-shadow-badge { filter: drop-shadow(0 2px 8px #f472b6); }
        .drop-shadow-star { filter: drop-shadow(0 1px 4px #fde68a); }
        .animate-pulse-btn { animation: pulseBtn 1.5s infinite alternate; }
        @keyframes pulseBtn { 0%{box-shadow:0 0 0 0 #bbf7d0;} 100%{box-shadow:0 0 16px 4px #fef9c3;} }
      `}</style>
    </div>
  );
};

export default CustomSlider;
