import React, { useState } from "react";
import { FaFacebookF, FaInstagram, FaTwitter, FaYoutube } from "react-icons/fa";
import { MdEmail, MdLocationOn, MdPhone } from "react-icons/md";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState("");

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (!email || !email.includes("@")) {
      setError("Please enter a valid email address.");
      return;
    }
    setSubscribed(true);
    setEmail("");
    setError("");
    setTimeout(() => setSubscribed(false), 3000);
  };

  return (
    <footer className="bg-gradient-to-b from-green-800 to-green-900 text-white pt-12 pb-6 px-4 sm:px-8 lg:px-16">
      {/* Main Content */}
      <div className="max-w-7xl mx-auto">
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Company Info */}
          <div className="space-y-5">
            <img
              src="https://woodmart.xtemos.com/vegetables/wp-content/uploads/sites/20/2024/02/vg-logo-white.svg"
              alt="Vegetables Logo"
              className="h-10 w-auto hover:scale-105 transition-transform duration-300"
            />
            <p className="leading-relaxed text-green-100 text-sm">
              From frozen veggie products to canned favorites such as beans to vegan
              alternatives, we have something for everyone.
            </p>
            
            <div className="space-y-3">
              <div className="flex items-start gap-3">
                <MdLocationOn className="text-green-300 mt-1 flex-shrink-0" />
                <p className="text-green-100 text-sm">123 Organic Street, Farmville, CA 90210</p>
              </div>
              <div className="flex items-center gap-3">
                <MdPhone className="text-green-300" />
                <p className="text-green-100 text-sm">(800) 123-4567</p>
              </div>
              <div className="flex items-center gap-3">
                <MdEmail className="text-green-300" />
                <p className="text-green-100 text-sm">info@organicveggies.com</p>
              </div>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-5">
            <h3 className="text-lg font-bold text-white border-b border-green-600 pb-2">Quick Links</h3>
            <ul className="space-y-2">
              {['About Us', 'Our Products', 'Blog', 'Testimonials', 'Contact Us', 'FAQ'].map((item) => (
                <li key={item}>
                  <a 
                    href="#" 
                    className="text-green-100 hover:text-white transition-colors text-sm flex items-center gap-2 before:content-['→'] before:text-transparent hover:before:text-green-300 before:transition-all"
                  >
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Popular Categories */}
          <div className="space-y-5">
            <h3 className="text-lg font-bold text-white border-b border-green-600 pb-2">Categories</h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2">
              {['Vegetables', 'Fruits', 'Seafood', 'Dairy', 'Fresh Fish', 'Mushrooms', 'Organic', 'Vegan', 'Gluten-Free'].map((category) => (
                <li key={category}>
                  <a 
                    href="#" 
                    className="text-green-100 hover:text-white transition-colors text-sm flex items-center gap-2 before:content-['•'] before:text-green-300"
                  >
                    {category}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div className="space-y-5">
            <h3 className="text-lg font-bold text-white border-b border-green-600 pb-2">Newsletter</h3>
            <p className="text-green-100 text-sm">
              Subscribe to our newsletter to receive updates on new products and special offers.
            </p>
            
            <form onSubmit={handleSubscribe} className="space-y-3">
              <div className="relative">
                <input
                  type="email"
                  placeholder="Your email address"
                  className="w-full px-4 py-3 rounded-lg text-gray-800 placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-300"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                  aria-label="Email address"
                />
                {error && (
                  <p className="absolute -bottom-5 left-0 text-red-200 text-xs">{error}</p>
                )}
                {subscribed && (
                  <p className="absolute -bottom-5 left-0 text-green-200 text-xs">Thank you for subscribing!</p>
                )}
              </div>
              <button
                type="submit"
                className="w-full bg-green-600 hover:bg-green-500 text-white font-medium px-4 py-3 rounded-lg transition-colors duration-300 shadow-md hover:shadow-lg"
                aria-label="Sign up for newsletter"
              >
                Subscribe Now
              </button>
            </form>

            <div className="pt-2">
              <h4 className="text-white mb-3">Follow Us</h4>
              <div className="flex gap-3">
                {[
                  { icon: <FaFacebookF size={18} />, color: "bg-blue-600 hover:bg-blue-700" },
                  { icon: <FaInstagram size={18} />, color: "bg-pink-600 hover:bg-pink-700" },
                  { icon: <FaTwitter size={18} />, color: "bg-blue-400 hover:bg-blue-500" },
                  { icon: <FaYoutube size={18} />, color: "bg-red-600 hover:bg-red-700" }
                ].map((social, index) => (
                  <a
                    key={index}
                    href="#"
                    className={`${social.color} text-white p-2 rounded-full transition-colors duration-300 flex items-center justify-center w-10 h-10`}
                    aria-label={`Follow us on ${social.icon.type.displayName}`}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-green-700 my-6"></div>

        {/* Bottom Section */}
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-green-200 text-sm text-center md:text-left">
            © {new Date().getFullYear()} Organic Vegetables. All rights reserved.
          </p>
          
          <div className="flex flex-wrap justify-center gap-4 md:gap-6">
            {['Privacy Policy', 'Terms of Service', 'Shipping Policy', 'Refund Policy'].map((item) => (
              <a
                key={item}
                href="#"
                className="text-green-200 hover:text-white text-sm transition-colors"
              >
                {item}
              </a>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <img 
              src="https://cdn-icons-png.flaticon.com/512/196/196578.png" 
              alt="Payment method" 
              className="h-6 opacity-80 hover:opacity-100 transition-opacity"
            />
            <img 
              src="https://cdn-icons-png.flaticon.com/512/196/196566.png" 
              alt="Payment method" 
              className="h-6 opacity-80 hover:opacity-100 transition-opacity"
            />
            <img 
              src="https://cdn-icons-png.flaticon.com/512/196/196561.png" 
              alt="Payment method" 
              className="h-6 opacity-80 hover:opacity-100 transition-opacity"
            />
            <img 
              src="https://cdn-icons-png.flaticon.com/512/196/196565.png" 
              alt="Payment method" 
              className="h-6 opacity-80 hover:opacity-100 transition-opacity"
            />
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;