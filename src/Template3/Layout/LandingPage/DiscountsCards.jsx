import React from "react";
import { discountCards } from "./data";

const DiscountsCards = () => {
  return (
    <section className="w-full py-12 sm:py-16 lg:py-20 px-4 sm:px-6 lg:px-8 bg-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {discountCards.map((card) => (
            <div
              key={card.id}
              className="relative h-64 sm:h-72 md:h-80 lg:h-96 rounded-2xl lg:rounded-3xl overflow-hidden shadow-sm group transition-all duration-300 hover:shadow-md"
              style={{
                backgroundImage: `url(${card.backgroundImage})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            >
              {/* Semi-transparent overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/30 to-transparent"></div>
              
              {/* Content container */}
              <div className="absolute inset-0 flex flex-col justify-end p-6 sm:p-8 lg:p-10">
                <div className="space-y-3 sm:space-y-4 transform transition-all duration-500 group-hover:translate-y-[-5px]">
                  <h3 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-white drop-shadow-lg">
                    {card.title}
                  </h3>
                  <p className="text-white/90 text-sm sm:text-base max-w-md drop-shadow">
                    {card.description}
                  </p>
                  <button className="mt-3 inline-flex items-center justify-center bg-white text-green-700 hover:bg-green-50 hover:text-green-800 font-medium px-6 py-2.5 sm:px-7 sm:py-3 text-sm sm:text-base rounded-lg shadow-sm transition-all duration-300 hover:shadow-md">
                    {card.buttonText}
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      className="ml-2 h-4 w-4"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M14 5l7 7m0 0l-7 7m7-7H3"
                      />
                    </svg>
                  </button>
                </div>
              </div>

              {/* Discount ribbon */}
              {card.discount && (
                <div className="absolute top-4 right-4">
                  <div className="bg-red-500 text-white text-xs sm:text-sm font-bold px-3 py-1.5 rounded-md shadow-lg rotate-3 transform origin-center">
                    <span className="block transform -rotate-3">{card.discount}</span>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default DiscountsCards;