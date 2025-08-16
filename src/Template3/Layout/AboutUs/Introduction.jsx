import React from "react";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";
const Introduction = () => {
  return (
    <section className="bg-[#f9f8f6] px-4 py-10 sm:px-6 md:px-12 lg:px-20 xl:px-32">
      <div className="max-w-7xl mx-auto">
        {/* Back Link */}
        <div className="mb-6">
  <Link
    to="/"
    className="flex items-center text-green-700 hover:text-green-900 transition"
  >
    <ArrowLeft className="mr-2" size={20} />
    Back to Home
  </Link>
</div>

        {/* Title */}
        <h1 className="text-4xl sm:text-5xl font-bold text-center text-green-800 mb-4">
          About Us
        </h1>
        <p className="text-center max-w-2xl mx-auto text-gray-600 text-base sm:text-lg mb-12">
          Discover who we are, what we stand for, and why we’re passionate
          about delivering natural quality — the Woodmart way.
        </p>

        {/* Content Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-10 items-start">
          {/* Left - Image */}
          <div className="overflow-hidden rounded-lg shadow-md">
            <img
              src="https://images.unsplash.com/photo-1742017193358-e4f271a6b7b9?q=80&w=1374&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
              alt="Our store"
              className="w-full min-lg:h-150 max-sm:h-100 min-md:h-210 object-cover transition-transform duration-300 hover:scale-105"
              loading="lazy"
            />
          </div>

          {/* Right - Text */}
          <div>
            <h2 className="text-3xl sm:text-4xl font-bold text-green-700 mb-4 leading-snug">
              Welcome to Our Store
            </h2>
            <p className="text-gray-700 mb-4 text-base sm:text-lg leading-relaxed">
              Nestled in the heart of nature, our journey started with a simple
              idea: to bring the warmth and authenticity of wood to every
              household. Far from the chaos of mass production, we focus on
              craftsmanship, care, and community.
            </p>
            <blockquote className="border-l-4 border-green-500 pl-4 italic text-gray-600 mb-4 text-sm sm:text-base">
              "A place where nature meets elegance — that’s the soul of
              Woodmart."
            </blockquote>
            <p className="text-gray-700 text-base sm:text-lg leading-relaxed">
              Every product we deliver tells a story of quality, heritage, and
              trust. Whether it’s your first time shopping with us or your tenth,
              we strive to make your experience memorable.
            </p>

            {/* Founder Card */}
            <div className="mt-6 p-5 sm:p-6 bg-white shadow-lg rounded-xl flex flex-col sm:flex-row items-start sm:items-center gap-4">
              <img
                src="https://randomuser.me/api/portraits/men/32.jpg"
                alt="Jacob Jones"
                className="w-16 h-16 sm:w-20 sm:h-20 rounded-full object-cover border-2 border-green-500"
              />
              <div>
                <h3 className="font-semibold text-lg sm:text-xl text-gray-800">
                  Jacob Jones
                </h3>
                <p className="text-sm text-gray-500 mb-1">Founder & CEO</p>
                <p className="text-gray-600 text-sm sm:text-base leading-snug">
                  Jacob's vision is rooted in quality and sustainability. His
                  passion for natural living shapes every product we create.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Introduction;
