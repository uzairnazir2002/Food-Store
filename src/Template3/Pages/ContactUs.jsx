import React from "react";
import { Mail, Phone, MapPin, ArrowLeft } from "lucide-react";
import Footer from "../Layout/LandingPage/Footer";
import { Link } from "react-router-dom";
const ContactUs = () => {
  return (
    <div>
      <div className="bg-[#fdfaf6] py-16 px-4 sm:px-8 lg:px-20 text-[#3e3e3e]">
        <div className="mb-6">
          <Link
            to="/"
            className="flex items-center text-green-700 hover:text-green-900 transition"
          >
            <ArrowLeft className="mr-2" size={20} />
            Back to Home
          </Link>
        </div>
        <h2 className="text-4xl font-bold text-center mb-4 text-green-800">
          Contact Us
        </h2>
        <p className="text-center text-gray-600 max-w-xl mx-auto mb-12">
          We'd love to hear from you! Whether it's feedback, questions, or
          custom orders — we’re here to help.
        </p>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Contact Info */}
          <div className="space-y-6">
            <div className="space-y-4 text-base">
              <div className="flex items-start gap-4">
                <Phone className="text-[#8d6e63] mt-1" />
                <div>
                  <h4 className="font-semibold">Phone</h4>
                  <p>+1 (234) 567-890</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <Mail className="text-[#8d6e63] mt-1" />
                <div>
                  <h4 className="font-semibold">Email</h4>
                  <p>support@woodmart.com</p>
                </div>
              </div>
              <div className="flex items-start gap-4">
                <MapPin className="text-[#8d6e63] mt-1" />
                <div>
                  <h4 className="font-semibold">Address</h4>
                  <p>123 Woodmart Avenue, Timber Town, USA</p>
                </div>
              </div>
            </div>

            {/* Embedded Map */}
            <div className="rounded-xl overflow-hidden shadow-lg">
              <iframe
                title="Woodmart Location"
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3153.015573215879!2d-122.40147798469442!3d37.78699657975769!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8085808d8a7b6f6b%3A0x48e2930f40390b47!2sTimber%20Town!5e0!3m2!1sen!2sus!4v1627401234567!5m2!1sen!2sus"
                width="100%"
                height="220"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
              ></iframe>
            </div>
          </div>

          {/* Contact Form */}
          <form className="bg-white shadow-xl rounded-2xl p-8 space-y-6">
            <div>
              <label htmlFor="name" className="block font-medium mb-1">
                Full Name
              </label>
              <input
                id="name"
                type="text"
                placeholder="John Doe"
                className="w-full border border-gray-300 focus:border-[#8d6e63] focus:ring-2 focus:ring-[#8d6e63]/30 p-3 rounded-lg transition"
                required
              />
            </div>
            <div>
              <label htmlFor="email" className="block font-medium mb-1">
                Email Address
              </label>
              <input
                id="email"
                type="email"
                placeholder="you@example.com"
                className="w-full border border-gray-300 focus:border-[#8d6e63] focus:ring-2 focus:ring-[#8d6e63]/30 p-3 rounded-lg transition"
                required
              />
            </div>
            <div>
              <label htmlFor="message" className="block font-medium mb-1">
                Your Message
              </label>
              <textarea
                id="message"
                placeholder="Tell us more about what you need..."
                rows={5}
                className="w-full border border-gray-300 focus:border-[#8d6e63] focus:ring-2 focus:ring-[#8d6e63]/30 p-3 rounded-lg transition"
                required
              />
            </div>
            <button
              type="submit"
              className="w-full bg-green-700 hover:bg-[#6d4c41] text-white font-semibold py-3 px-6 rounded-xl transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default ContactUs;
