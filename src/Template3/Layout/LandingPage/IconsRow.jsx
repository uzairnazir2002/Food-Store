import React from "react";
import { iconItems } from "./data";

const IconsRow = () => {
  return (
    <section
      className="relative py-10 px-2 sm:px-8 bg-gradient-to-r from-cream via-white to-cream overflow-hidden"
      aria-label="Feature highlights"
    >
      {/* Decorative blurred background shapes */}
      <div className="absolute -top-10 -left-10 w-60 h-60 bg-gradient-to-br from-green-200 via-cream to-yellow-100 rounded-full opacity-30 blur-2xl pointer-events-none z-0" />
      <div className="absolute -bottom-16 right-0 w-72 h-72 bg-gradient-to-tr from-yellow-100 via-cream to-green-100 rounded-full opacity-20 blur-2xl pointer-events-none z-0" />
      <div className="relative z-10 flex flex-wrap justify-center gap-8 md:gap-12 lg:gap-16">
        {iconItems.map((item, i) => (
          <div
            key={i}
            className="group flex flex-col items-center text-center w-28 sm:w-32 md:w-36 transition-transform duration-300 hover:scale-105 focus-within:scale-105"
            tabIndex={0}
            aria-label={item.label}
          >
            <div
              className="w-20 h-20 md:w-24 md:h-24 rounded-3xl bg-white/60 backdrop-blur-md shadow-xl border border-white/40 flex items-center justify-center mb-3 transition-all duration-300 group-hover:shadow-2xl group-hover:bg-white/80 group-focus-within:shadow-2xl group-focus-within:bg-white/80"
            >
              <div
                className="w-14 h-14 md:w-16 md:h-16 rounded-full bg-gradient-to-br from-green-100 via-yellow-50 to-cream shadow-inner flex items-center justify-center transition-transform duration-300 group-hover:scale-110 group-focus-within:scale-110"
                style={{ backgroundImage: `url('${item.iconUrl}')`, backgroundSize: '60%', backgroundRepeat: 'no-repeat', backgroundPosition: 'center' }}
                aria-hidden="true"
              />
            </div>
            <span className="mt-1 text-base md:text-lg font-semibold text-gray-800 tracking-tight drop-shadow-sm group-hover:text-green-700 group-focus-within:text-green-700 transition-colors duration-300">
              {item.label}
            </span>
          </div>
        ))}
      </div>
    </section>
  );
};

export default IconsRow;
