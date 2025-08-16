import React from "react";
import {
  Truck,
  Timer,
  ShieldCheck,
  ChevronDown,
  ArrowLeft,
} from "lucide-react";
import Footer from "../Layout/LandingPage/Footer";
import { Link } from "react-router-dom";
const faqs = [
  {
    question: "How long does delivery take?",
    answer:
      "Standard delivery takes 3-5 business days. Express options are available at checkout.",
  },
  {
    question: "Do you offer international shipping?",
    answer:
      "Currently, we only ship within the United States. Stay tuned for updates!",
  },
  {
    question: "Can I track my order?",
    answer: "Yes, a tracking number will be provided once your order ships.",
  },
  {
    question: "What should I do if my order is damaged?",
    answer:
      "Please contact us immediately with photos and we’ll make it right.",
  },
];

const Delivery = () => {
  return (
    <div>
      <div className="bg-[#fdfaf6] px-4 sm:px-8 lg:px-20 py-16 text-[#3e3e3e]">
        <div className="mb-6">
          <Link
            to="/"
            className="flex items-center text-green-700 hover:text-green-900 transition"
          >
            <ArrowLeft className="mr-2" size={20} />
            Back to Home
          </Link>
        </div>
        <h2 className="text-4xl font-bold text-center mb-6 text-green-700">
          Delivery Information
        </h2>
        <p className="text-center text-gray-600 max-w-2xl mx-auto mb-12">
          We ensure fast and secure delivery across the country. Here's what you
          can expect when you order from Woodmart.
        </p>

        {/* Delivery Highlights */}
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3 text-center">
          <div className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition">
            <Truck className="mx-auto text-[#8d6e63]" size={40} />
            <h4 className="mt-4 font-semibold text-xl ">Fast Delivery</h4>
            <p className="text-sm mt-2 text-gray-600">
              Get your products quickly with our trusted logistics partners.
            </p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition">
            <Timer className="mx-auto text-[#8d6e63]" size={40} />
            <h4 className="mt-4 font-semibold text-xl">Delivery Times</h4>
            <p className="text-sm mt-2 text-gray-600">
              Orders ship within 1-2 business days, excluding weekends.
            </p>
          </div>
          <div className="p-6 bg-white rounded-2xl shadow-lg hover:shadow-2xl transition">
            <ShieldCheck className="mx-auto text-[#8d6e63]" size={40} />
            <h4 className="mt-4 font-semibold text-xl">Secure Packaging</h4>
            <p className="text-sm mt-2 text-gray-600">
              All items are packaged with care to prevent damage.
            </p>
          </div>
        </div>

        {/* Divider */}
        <div className="my-16 border-t border-gray-300 max-w-4xl mx-auto"></div>

        {/* FAQ Section */}
        <div>
          <h3 className="text-3xl font-bold text-center text-green-700 mb-10">
            Frequently Asked Questions
          </h3>
          <div className="space-y-4 max-w-3xl mx-auto">
            {faqs.map((faq, index) => (
              <details
                key={index}
                className="group bg-white px-6 py-4 rounded-xl shadow-md open:shadow-lg transition"
              >
                <summary className="font-medium text-lg flex justify-between items-center cursor-pointer">
                  {faq.question}
                  <ChevronDown
                    className="ml-2 text-[#8d6e63] transition-transform group-open:rotate-180"
                    size={20}
                  />
                </summary>
                <p className="text-sm mt-2 text-gray-600 leading-relaxed">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default Delivery;
