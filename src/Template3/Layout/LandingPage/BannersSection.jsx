import React, { useRef } from "react";
import CustomSlider from "./CustomSlider";
import { promoCards } from "./data";

// Animated SVG icon (floating fruit example)
const FloatingFruit = ({ className, style }) => (
  <svg viewBox="0 0 48 48" fill="none" className={className} style={style} aria-hidden="true">
    <circle cx="24" cy="24" r="20" fill="#FDE68A" />
    <ellipse cx="24" cy="24" rx="12" ry="16" fill="#34D399" />
    <ellipse cx="24" cy="20" rx="6" ry="8" fill="#F59E42" />
  </svg>
);

// Simple star rating
const Stars = ({ count = 5, value = 4 }) => (
  <div className="flex items-center justify-center gap-0.5">
    {[...Array(count)].map((_, i) => (
      <svg key={i} className={`w-4 h-4 ${i < value ? 'text-yellow-400' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.175c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.38-2.455a1 1 0 00-1.175 0l-3.38 2.455c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.05 9.394c-.783-.57-.38-1.81.588-1.81h4.175a1 1 0 00.95-.69l1.286-3.967z"/></svg>
    ))}
  </div>
);

// Simple countdown timer (static demo)
const Countdown = () => (
  <span className="inline-block bg-red-100 text-red-700 text-xs font-bold px-2 py-0.5 rounded-full animate-pulse ml-2">02:15:09</span>
);

const BADGES = ["Hot", "New"];

const BannersSection = () => {
  const parallaxRefs = useRef([]);

  // Parallax effect handler
  const handleParallax = (e, idx) => {
    const card = parallaxRefs.current[idx];
    if (!card) return;
    const rect = card.getBoundingClientRect();
    const x = e.nativeEvent.offsetX / rect.width;
    const y = e.nativeEvent.offsetY / rect.height;
    const moveX = (x - 0.5) * 16; // px
    const moveY = (y - 0.5) * 16; // px
    card.querySelector('.parallax-bg').style.transform = `scale(1.12) translate(${moveX}px, ${moveY}px)`;
  };
  const resetParallax = (idx) => {
    const card = parallaxRefs.current[idx];
    if (!card) return;
    card.querySelector('.parallax-bg').style.transform = '';
  };

  return (
    <section className="relative px-2 sm:px-6 lg:px-12 py-12 bg-gradient-to-br from-cream via-white to-green-50 overflow-hidden" aria-label="Main banners">
      {/* Animated floating SVG icons */}
      <FloatingFruit className="absolute left-10 top-10 w-16 h-16 animate-float-slow opacity-60 z-0" style={{ animationDelay: '0s' }} />
      <FloatingFruit className="absolute right-20 top-1/2 w-12 h-12 animate-float-medium opacity-40 z-0" style={{ animationDelay: '1.5s' }} />
      <FloatingFruit className="absolute left-1/3 bottom-10 w-20 h-20 animate-float-fast opacity-30 z-0" style={{ animationDelay: '2.5s' }} />
      {/* Decorative blurred background shapes */}
      <div className="absolute -top-16 -left-16 w-80 h-80 bg-gradient-to-br from-green-200 via-cream to-yellow-100 rounded-full opacity-30 blur-2xl pointer-events-none z-0" />
      <div className="absolute -bottom-24 right-0 w-96 h-96 bg-gradient-to-tr from-yellow-100 via-cream to-green-100 rounded-full opacity-20 blur-2xl pointer-events-none z-0" />
      <div className="relative z-10 grid grid-cols-1 lg:grid-cols-5 gap-8 items-stretch">
        {/* Slider */}
        <div className="lg:col-span-3 flex items-stretch">
          <CustomSlider />
        </div>
        {/* Promo Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 lg:col-span-2">
          {promoCards.map((card, index) => (
            <div
              key={index}
              ref={el => parallaxRefs.current[index] = el}
              className="relative h-52 sm:h-60 lg:h-full rounded-3xl overflow-hidden shadow-2xl group border border-white/40 bg-white/60 backdrop-blur-md transition-all duration-500 hover:scale-105 hover:shadow-3xl focus-within:scale-105 focus-within:shadow-3xl"
              tabIndex={0}
              aria-label={card.title}
              onMouseMove={e => handleParallax(e, index)}
              onMouseLeave={() => resetParallax(index)}
            >
              {/* Parallax background image */}
              <div
                className="parallax-bg absolute inset-0 bg-cover bg-center transition-transform duration-700 scale-110 group-hover:scale-100 group-focus-within:scale-100"
                style={{ backgroundImage: `url(${card.bgImage})` }}
                aria-hidden="true"
              />
              {/* Glassy overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-white/60 via-white/30 to-white/10 z-0" />
              {/* Badges */}
              <div className="absolute top-3 left-3 flex gap-2 z-20">
                {BADGES.map((badge, i) => (
                  <span key={i} className={`px-2 py-0.5 rounded-full text-xs font-bold shadow bg-${badge === 'Hot' ? 'red' : 'green'}-100 text-${badge === 'Hot' ? 'red' : 'green'}-700 animate-bounce`}>{badge}</span>
                ))}
              </div>
              {/* Content */}
              <div className="relative z-10 flex flex-col justify-center items-center h-full px-4 text-center">
                <p className="text-xs sm:text-sm font-medium text-green-700 drop-shadow-sm tracking-wide mb-1 uppercase">{card.subtitle}
                  {/* Countdown timer on first card */}
                  {index === 0 && <Countdown />}
                </p>
                <h2 className="text-xl sm:text-2xl font-extrabold text-gray-900 drop-shadow-md mb-2 tracking-tight">{card.title}</h2>
                {/* Stars on second card */}
                {index === 1 && <Stars value={5} />}
                <button
                  className={`mt-2 text-sm sm:text-base font-semibold py-2 px-5 rounded-full shadow-md bg-gradient-to-r from-green-400 via-yellow-200 to-cream text-gray-900 hover:from-green-500 hover:to-yellow-300 hover:scale-105 focus:outline-none focus:ring-2 focus:ring-green-400 transition-all duration-300 ${card.buttonColor}`}
                >
                  {card.buttonText}
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
      {/* Animations for floating icons */}
      <style>{`
        @keyframes float-slow { 0%,100%{transform:translateY(0);} 50%{transform:translateY(-18px);} }
        @keyframes float-medium { 0%,100%{transform:translateY(0);} 50%{transform:translateY(-12px);} }
        @keyframes float-fast { 0%,100%{transform:translateY(0);} 50%{transform:translateY(-24px);} }
        .animate-float-slow { animation: float-slow 6s ease-in-out infinite; }
        .animate-float-medium { animation: float-medium 4s ease-in-out infinite; }
        .animate-float-fast { animation: float-fast 3s ease-in-out infinite; }
        .animate-bounce { animation: bounce 1.2s infinite alternate; }
        .animate-fade-in-up { animation: fadeInUp 0.8s cubic-bezier(.39,.575,.565,1) both; }
        @keyframes fadeInUp { 0%{opacity:0;transform:translateY(30px);} 100%{opacity:1;transform:translateY(0);} }
      `}</style>
    </section>
  );
};

export default BannersSection;
