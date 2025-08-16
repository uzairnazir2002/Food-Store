import React, { useState, useEffect } from "react";

// If you want to move this to a data file, you can import it instead
const testimonials = [
  {
    name: "Emily R.",
    avatar: "https://randomuser.me/api/portraits/women/44.jpg",
    review: "The freshest produce I've ever had delivered! Highly recommend this store for anyone who loves healthy food.",
    role: "Organic Food Enthusiast"
  },
  {
    name: "Michael B.",
    avatar: "https://randomuser.me/api/portraits/men/32.jpg",
    review: "Fast delivery and amazing quality. The salmon was perfect and the bread was so fresh!",
    role: "Home Chef"
  },
  {
    name: "Sara K.",
    avatar: "https://randomuser.me/api/portraits/women/68.jpg",
    review: "Customer service is top-notch. I had an issue with my order and they resolved it right away. Will order again!",
    role: "Busy Professional"
  },
];

export default function Testimonials() {
  const [index, setIndex] = useState(0);
  const [isAutoPlaying, setIsAutoPlaying] = useState(true);
  
  const prev = () => {
    setIsAutoPlaying(false);
    setIndex((i) => (i === 0 ? testimonials.length - 1 : i - 1));
  };
  
  const next = () => {
    setIsAutoPlaying(false);
    setIndex((i) => (i === testimonials.length - 1 ? 0 : i + 1));
  };
  
  const goTo = (i) => {
    setIsAutoPlaying(false);
    setIndex(i);
  };

  // Auto-rotate testimonials
  useEffect(() => {
    if (!isAutoPlaying) return;
    
    const interval = setInterval(() => {
      setIndex((i) => (i === testimonials.length - 1 ? 0 : i + 1));
    }, 5000);
    
    return () => clearInterval(interval);
  }, [isAutoPlaying]);

  return (
    <section className="py-16 px-4 sm:px-8 lg:px-20 bg-gradient-to-b from-green-50 to-white">
      <div className="max-w-7xl mx-auto">
        <h2 className="text-3xl md:text-4xl font-bold text-green-700 mb-4 text-center">
          What Our Customers Say
        </h2>
        <p className="text-gray-600 text-center max-w-2xl mx-auto mb-12">
          Don't just take our word for it - hear from people who've experienced our service
        </p>
        
        <div className="relative">
          {/* Testimonial Cards */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, i) => (
              <div 
                key={i}
                className={`bg-white rounded-xl shadow-md p-6 transition-all duration-500 transform ${
                  i === index 
                    ? "scale-105 shadow-lg border-2 border-green-200" 
                    : "opacity-70 scale-95"
                }`}
                onClick={() => goTo(i)}
              >
                <div className="flex flex-col items-center text-center h-full">
                  <img 
                    src={testimonial.avatar} 
                    alt={`Testimonial from ${testimonial.name}`} 
                    className="w-16 h-16 object-cover rounded-full mb-4 border-4 border-green-100 shadow-sm"
                  />
                  <div className="flex-grow">
                    <p className="text-gray-700 mb-4 italic text-sm md:text-base">
                      "{testimonial.review}"
                    </p>
                  </div>
                  <div>
                    <span className="font-semibold text-green-700 block">{testimonial.name}</span>
                    <span className="text-gray-500 text-sm">{testimonial.role}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Navigation Arrows - for mobile */}
          <div className="md:hidden flex justify-center mt-6 space-x-4">
            <button 
              onClick={prev} 
              className="bg-green-600 hover:bg-green-700 text-white rounded-full p-2 shadow transition-all"
              aria-label="Previous testimonial"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M12.707 5.293a1 1 0 010 1.414L9.414 10l3.293 3.293a1 1 0 01-1.414 1.414l-4-4a1 1 0 010-1.414l4-4a1 1 0 011.414 0z" clipRule="evenodd" />
              </svg>
            </button>
            <button 
              onClick={next} 
              className="bg-green-600 hover:bg-green-700 text-white rounded-full p-2 shadow transition-all"
              aria-label="Next testimonial"
            >
              <svg xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" viewBox="0 0 20 20" fill="currentColor">
                <path fillRule="evenodd" d="M7.293 14.707a1 1 0 010-1.414L10.586 10 7.293 6.707a1 1 0 011.414-1.414l4 4a1 1 0 010 1.414l-4 4a1 1 0 01-1.414 0z" clipRule="evenodd" />
              </svg>
            </button>
          </div>

          {/* Dots Indicator */}
          <div className="flex justify-center gap-2 mt-8">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                className={`w-3 h-3 rounded-full transition-all ${
                  i === index 
                    ? 'bg-green-600 w-6' 
                    : 'bg-green-200 hover:bg-green-400'
                }`}
                aria-label={`Go to testimonial ${i + 1}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}