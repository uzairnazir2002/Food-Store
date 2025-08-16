import React, { useEffect, useState, useRef } from "react";
import { useNavigate } from "react-router-dom";
import { useCart } from "./AddToCart/CartContext";
import { Swiper, SwiperSlide } from 'swiper/react';
import { Navigation, Pagination, Autoplay, A11y, Keyboard } from 'swiper/modules';
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination';

const starIcon = (
  <svg className="w-4 h-4 text-yellow-400 inline-block" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.175c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.38-2.455a1 1 0 00-1.175 0l-3.38 2.455c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.05 9.394c-.783-.57-.38-1.81.588-1.81h4.175a1 1 0 00.95-.69l1.286-3.967z"/></svg>
);

const skeletons = Array(3).fill(0);

const RecentlyViewed = () => {
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const [recentlyViewed, setRecentlyViewed] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [addedId, setAddedId] = useState(null);
  const [loading, setLoading] = useState(true);
  const swiperRef = useRef(null);

  useEffect(() => {
    setLoading(true);
    setTimeout(() => {
      try {
        const stored = localStorage.getItem("recentlyViewed");
        if (stored) {
          const parsed = JSON.parse(stored);
          if (Array.isArray(parsed) && parsed.length > 0) {
            setRecentlyViewed(parsed);
          }
        }
      } catch (e) {
        setRecentlyViewed([]);
      }
      setLoading(false);
    }, 900);
  }, []);

  const clearHistory = () => {
    localStorage.removeItem("recentlyViewed");
    setRecentlyViewed([]);
    setShowModal(false);
  };

  const handleAddToCart = (item) => {
    addToCart(item);
    setAddedId(item.id);
    setTimeout(() => setAddedId(null), 1200);
  };

  const handleCardClick = (id) => {
    navigate(`/product/${id}`);
  };

  const handlePrev = () => {
    if (swiperRef.current) {
      swiperRef.current.swiper.slidePrev();
    }
  };

  const handleNext = () => {
    if (swiperRef.current) {
      swiperRef.current.swiper.slideNext();
    }
  };

  return (
    <section className="w-full py-8 md:py-12 px-4 sm:px-6 lg:px-8 bg-gradient-to-r from-cream-50 via-white to-cream-50 rounded-3xl shadow-lg border border-green-100/60 my-8 md:my-12 relative overflow-hidden">
      {/* Decorative elements */}
      <div className="absolute -top-10 -left-10 w-60 h-60 bg-gradient-to-br from-green-100/40 via-cream-50/40 to-yellow-100/40 rounded-full opacity-30 blur-2xl pointer-events-none z-0" />
      <div className="absolute -bottom-16 right-0 w-72 h-72 bg-gradient-to-tr from-yellow-100/40 via-cream-50/40 to-green-100/40 rounded-full opacity-20 blur-2xl pointer-events-none z-0" />
      <div className="absolute inset-0 pointer-events-none z-0">
        <div className="w-full h-full bg-gradient-to-br from-green-50/30 via-yellow-50/30 to-cream-50/30 rounded-3xl" />
      </div>

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="flex flex-col sm:flex-row items-center justify-between mb-6 md:mb-8 gap-4">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-bold md:font-extrabold text-green-800 drop-shadow-sm tracking-tight text-center w-full sm:w-auto">
            <span className="inline-block bg-white/80 px-4 sm:px-6 py-2 rounded-2xl shadow-sm border border-green-100/60">Recently Viewed</span>
          </h2>
          {recentlyViewed.length > 0 && (
            <button
              className="ml-auto bg-yellow-100 hover:bg-yellow-200 text-yellow-700 font-medium md:font-semibold px-4 py-1.5 md:px-5 md:py-2 rounded-full shadow-sm transition-all duration-200 text-sm md:text-base border border-yellow-200 focus:outline-none focus:ring-2 focus:ring-yellow-200"
              onClick={() => setShowModal(true)}
            >
              Clear History
            </button>
          )}
        </div>

        <div className="relative">
          <Swiper
            ref={swiperRef}
            modules={[Navigation, Pagination, Autoplay, A11y, Keyboard]}
            spaceBetween={16}
            slidesPerView={1.2}
            grabCursor={true}
            keyboard={{ enabled: true }}
            pagination={{ 
              clickable: true,
              el: '.swiper-pagination-custom',
              type: 'bullets',
              bulletClass: 'swiper-pagination-bullet-custom',
              bulletActiveClass: 'swiper-pagination-bullet-active-custom'
            }}
            autoplay={{ 
              delay: 5000, 
              disableOnInteraction: false,
              pauseOnMouseEnter: true
            }}
            breakpoints={{
              320: { slidesPerView: 1.1, spaceBetween: 12 },
              400: { slidesPerView: 1.2, spaceBetween: 14 },
              480: { slidesPerView: 1.3, spaceBetween: 16 },
              640: { slidesPerView: 1.8, spaceBetween: 18 },
              768: { slidesPerView: 2.3, spaceBetween: 20 },
              900: { slidesPerView: 2.8, spaceBetween: 22 },
              1024: { slidesPerView: 3.2, spaceBetween: 24 },
              1280: { slidesPerView: 4, spaceBetween: 28 },
            }}
            className="pb-10 md:pb-12"
          >
            {loading
              ? skeletons.map((_, idx) => (
                  <SwiperSlide key={idx}>
                    <div className="min-w-[200px] max-w-xs bg-gradient-to-br from-green-50 via-yellow-50 to-cream-50/90 rounded-2xl md:rounded-3xl shadow p-4 md:p-5 flex flex-col items-center border border-green-100/60 animate-pulse h-[320px] md:h-[350px]">
                      <div className="w-28 h-28 md:w-32 md:h-32 mb-3 md:mb-4 rounded-xl md:rounded-2xl bg-gray-200" />
                      <div className="h-5 bg-gray-200 rounded w-3/4 mb-2" />
                      <div className="h-4 bg-gray-100 rounded w-1/2 mb-2" />
                      <div className="h-4 bg-gray-100 rounded w-1/3 mb-2" />
                      <div className="flex-1" />
                      <div className="h-9 md:h-10 bg-gray-200 rounded-full w-full mt-3 md:mt-4" />
                    </div>
                  </SwiperSlide>
                ))
              : recentlyViewed.length === 0 ? (
                  <SwiperSlide>
                    <div className="text-center text-gray-500 py-8 md:py-12 text-lg md:text-xl font-medium">
                      No recently viewed products. Start exploring!
                    </div>
                  </SwiperSlide>
                ) : (
                  recentlyViewed.map((item, idx) => (
                    <SwiperSlide key={item.id}>
                      <div
                        className="min-w-[200px] max-w-xs bg-gradient-to-br from-green-50 via-yellow-50 to-cream-50/90 backdrop-blur-sm rounded-2xl md:rounded-3xl shadow-md p-4 md:p-5 flex flex-col items-center border border-green-100/60 transition-transform duration-300 hover:scale-[1.02] hover:shadow-lg group relative cursor-pointer hover:ring-1 hover:ring-green-200 focus-within:ring-2 focus-within:ring-green-300 h-[320px] md:h-[350px]"
                        style={{
                          animationDelay: `${0.1 + idx * 0.13}s`,
                          animationFillMode: "both",
                        }}
                        tabIndex={0}
                        aria-label={`Recently viewed product: ${item.title}`}
                        onClick={() => handleCardClick(item.id)}
                        onKeyDown={e => { if (e.key === 'Enter' || e.key === ' ') handleCardClick(item.id); }}
                      >
                        <div className="relative w-28 h-28 md:w-32 md:h-32 mb-3 md:mb-4 rounded-xl md:rounded-2xl overflow-hidden shadow-md group-hover:shadow-lg transition-shadow duration-300">
                          <img
                            src={item.image}
                            alt={item.title}
                            className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
                            loading="lazy"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-yellow-50/60 via-transparent to-transparent" />
                          {item.discount && (
                            <span className="absolute top-2 left-2 px-2 py-1 rounded-full text-xs font-bold bg-yellow-100/90 text-yellow-700 border border-yellow-200/50 shadow-sm" title="Discount available!">
                              {item.discount}
                            </span>
                          )}
                        </div>
                        <h3 className="text-base md:text-lg font-bold text-gray-900 text-center line-clamp-2 w-full mb-1" title={item.title}>
                          {item.title}
                        </h3>
                        {item.category && (
                          <div className="text-xs text-green-700 font-medium mb-1">{item.category}</div>
                        )}
                        <div className="flex items-center gap-2 mb-1">
                          {item.oldPrice && (
                            <span className="text-xs text-red-500 line-through">{item.oldPrice}</span>
                          )}
                          <span className="text-green-700 font-bold md:font-extrabold text-base md:text-lg">{item.newPrice}</span>
                          <span className="text-xs text-gray-500">{item.unit}</span>
                        </div>
                        {item.rating && (
                          <div className="flex items-center gap-1 mb-1">
                            {[...Array(5)].map((_, i) => (
                              <span key={i}>{i < Math.round(item.rating) ? starIcon : <svg className="w-4 h-4 text-gray-300 inline-block" fill="currentColor" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.286 3.967a1 1 0 00.95.69h4.175c.969 0 1.371 1.24.588 1.81l-3.38 2.455a1 1 0 00-.364 1.118l1.287 3.966c.3.922-.755 1.688-1.54 1.118l-3.38-2.455a1 1 0 00-1.175 0l-3.38 2.455c-.784.57-1.838-.196-1.54-1.118l1.287-3.966a1 1 0 00-.364-1.118L2.05 9.394c-.783-.57-.38-1.81.588-1.81h4.175a1 1 0 00.95-.69l1.286-3.967z"/></svg>}</span>
                            ))}
                            <span className="text-xs text-gray-500">({item.rating})</span>
                          </div>
                        )}
                        <button
                          className={`mt-2 md:mt-3 bg-green-600 hover:bg-green-700 text-white font-semibold py-1.5 md:py-2 px-4 md:px-6 rounded-full shadow-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-green-200 text-sm md:text-base flex items-center justify-center w-full max-w-[180px] ${addedId === item.id ? 'opacity-60 cursor-not-allowed' : ''}`}
                          onClick={e => { e.stopPropagation(); handleAddToCart(item); }}
                          tabIndex={0}
                          aria-label={addedId === item.id ? `Added ${item.title} to cart` : `Add ${item.title} to cart`}
                          disabled={addedId === item.id}
                          title="Add to cart"
                        >
                          {addedId === item.id ? (
                            <svg className="w-4 h-4 md:w-5 md:h-5 mr-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" /></svg>
                          ) : (
                            <svg className="w-4 h-4 md:w-5 md:h-5 mr-1" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13l-1.35 2.7A1 1 0 007.5 17h9a1 1 0 00.85-1.53L17 13M7 13V6a1 1 0 011-1h5a1 1 0 011 1v7" /></svg>
                          )}
                          {addedId === item.id ? "Added!" : "Add to Cart"}
                        </button>
                      </div>
                    </SwiperSlide>
                  ))
                )}
          </Swiper>

          {/* Custom Navigation Buttons */}
          {recentlyViewed.length > 0 && !loading && (
            <>
              <button
                onClick={handlePrev}
                className="swiper-button-prev-custom absolute left-2 md:left-4 top-1/2 -translate-y-1/2 w-8 h-8 md:w-10 md:h-10 bg-white/95 hover:bg-white border border-green-200 rounded-full flex items-center justify-center cursor-pointer transition-all duration-200 shadow-md hover:shadow-lg z-20 backdrop-blur-sm hover:scale-110 active:scale-95 focus:outline-none focus:ring-2 focus:ring-green-300"
                aria-label="Previous product"
              >
                <svg className="w-4 h-4 md:w-5 md:h-5 text-green-700" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                </svg>
              </button>
              <button
                onClick={handleNext}
                className="swiper-button-next-custom absolute right-2 md:right-4 top-1/2 -translate-y-1/2 w-8 h-8 md:w-10 md:h-10 bg-white/95 hover:bg-white border border-green-200 rounded-full flex items-center justify-center cursor-pointer transition-all duration-200 shadow-md hover:shadow-lg z-20 backdrop-blur-sm hover:scale-110 active:scale-95 focus:outline-none focus:ring-2 focus:ring-green-300"
                aria-label="Next product"
              >
                <svg className="w-4 h-4 md:w-5 md:h-5 text-green-700" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                </svg>
              </button>
            </>
          )}

          {/* Custom Pagination */}
          {recentlyViewed.length > 0 && !loading && (
            <div className="swiper-pagination-custom flex justify-center gap-1.5 mt-4 md:mt-6" />
          )}
        </div>
      </div>
      
      {/* Modal for clear history confirmation */}
      {showModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/40 p-4">
          <div className="bg-white/95 backdrop-blur-lg rounded-2xl md:rounded-3xl shadow-xl p-6 md:p-8 max-w-xs sm:max-w-md w-full flex flex-col items-center relative animate-slider-fade-in border border-green-100">
            <button
              className="absolute top-2 right-2 bg-gray-100 hover:bg-gray-200 rounded-full p-1.5 text-gray-600 transition-colors"
              onClick={() => setShowModal(false)}
              aria-label="Close"
              autoFocus
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" /></svg>
            </button>
            <div className="text-3xl mb-3 md:mb-4">🗑️</div>
            <div className="text-lg sm:text-xl font-bold text-green-800 text-center mb-2">Clear Recently Viewed?</div>
            <div className="text-sm text-gray-600 text-center mb-4 md:mb-5">This will remove all products from your recently viewed list.</div>
            <div className="flex gap-3 md:gap-4 w-full justify-center">
              <button
                className="bg-yellow-500 hover:bg-yellow-600 text-white font-semibold py-1.5 md:py-2 px-4 md:px-6 rounded-full shadow-sm transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-yellow-200 text-sm md:text-base"
                onClick={clearHistory}
              >
                Yes, Clear
              </button>
              <button
                className="bg-white border border-green-200 text-green-700 font-semibold py-1.5 md:py-2 px-4 md:px-6 rounded-full shadow-sm hover:bg-green-50 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-green-200 text-sm md:text-base"
                onClick={() => setShowModal(false)}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes fancyInUp {
          0% { opacity: 0; transform: translateY(30px) scale(0.95); }
          60% { opacity: 1; transform: translateY(-8px) scale(1.02); }
          80% { transform: translateY(3px) scale(0.98); }
          100% { opacity: 1; transform: translateY(0) scale(1); }
        }
        .animate-fancy-in-up {
          animation: fancyInUp 0.7s cubic-bezier(.22,1.15,.47,1.13);
        }
        
        .animate-slider-fade-in { 
          animation: sliderFadeIn 0.5s cubic-bezier(.39,.575,.565,1) both; 
        }
        @keyframes sliderFadeIn { 
          0% { opacity: 0; transform: translateY(20px) scale(0.98); } 
          100% { opacity: 1; transform: translateY(0) scale(1); } 
        }
        
        /* Custom pagination styles */
        .swiper-pagination-bullet-custom {
          width: 8px;
          height: 8px;
          display: inline-block;
          border-radius: 4px;
          background: #d1d5db;
          opacity: 0.6;
          transition: all 0.3s ease;
        }
        
        .swiper-pagination-bullet-active-custom {
          width: 20px;
          background: #047857;
          opacity: 1;
        }
        
        /* Custom navigation button styles */
        .swiper-button-prev-custom,
        .swiper-button-next-custom {
          opacity: 0.9;
          transition: all 0.3s cubic-bezier(0.25, 0.46, 0.45, 0.94);
          transform: translateY(-50%) scale(1);
        }
        
        .swiper-button-prev-custom:hover,
        .swiper-button-next-custom:hover {
          opacity: 1;
          transform: translateY(-50%) scale(1.1);
          box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
        }
        
        .swiper-button-prev-custom:active,
        .swiper-button-next-custom:active {
          transform: translateY(-50%) scale(0.95);
        }
        
        .swiper-button-prev-custom:focus,
        .swiper-button-next-custom:focus {
          outline: none;
          box-shadow: 0 0 0 2px rgba(5, 150, 105, 0.5);
        }
        
        /* Hide buttons on mobile */
        @media (max-width: 640px) {
          .swiper-button-prev-custom,
          .swiper-button-next-custom {
            display: none !important;
          }
        }
      `}</style>
    </section>
  );
};

export default RecentlyViewed;