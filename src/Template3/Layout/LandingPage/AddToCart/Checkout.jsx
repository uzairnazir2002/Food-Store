import React, { useState } from "react";
import { useCart } from "./CartContext";
import {
  ArrowLeft,
  Truck,
  BadgeCheck,
  Home,
  Phone,
  Mail,
  User,
  Globe,
  MapPin,
  Building2,
  FileText,
  UserPlus,
  Box,
} from "lucide-react";

const Checkout = () => {
  const { cartItems, total, clearCart } = useCart();

  // Coupon state
  const [coupon, setCoupon] = useState("");
  const [couponApplied, setCouponApplied] = useState(false);
  const [discount, setDiscount] = useState(0);
  const [couponError, setCouponError] = useState("");

  const [billing, setBilling] = useState({
    firstName: "",
    lastName: "",
    phone: "",
    email: "",
    country: "United Kingdom (UK)",
    city: "",
    address: "",
    postcode: "",
    createAccount: false,
    shipDifferent: false,
    shippingAddress: {
      address: "",
      city: "",
      postcode: "",
    },
    orderNotes: "",
  });

  const [showPaymentModal, setShowPaymentModal] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const handlePlaceOrder = () => {
    if (!billing.firstName || !billing.lastName || !billing.phone || !billing.email || !billing.city || !billing.address || !billing.postcode) {
      alert("❌ Please fill in all required billing details.");
      return;
    }
    alert("🎉 Order placed successfully!");
    clearCart();
  };

  const handleApplyCoupon = () => {
    // Demo: 'SAVE10' gives 10% off
    if (coupon.trim().toUpperCase() === "SAVE10") {
      setDiscount(0.1); // 10% off
      setCouponApplied(true);
      setCouponError("");
    } else {
      setDiscount(0);
      setCouponApplied(false);
      setCouponError("Invalid or expired coupon code.");
    }
  };

  const handleChange = (e, group = "billing") => {
    const { name, value, type, checked } = e.target;
    if (group === "shippingAddress") {
      setBilling((prev) => ({
        ...prev,
        shippingAddress: {
          ...prev.shippingAddress,
          [name]: value,
        },
      }));
    } else {
      setBilling((prev) => ({
        ...prev,
        [name]: type === "checkbox" ? checked : value,
      }));
    }
  };

  const handleDemoPayment = () => {
    setShowPaymentModal(true);
    setTimeout(() => {
      setPaymentSuccess(true);
      clearCart();
    }, 2000);
  };

  const isBillingComplete = billing.firstName && billing.lastName && billing.phone && billing.email && billing.city && billing.address && billing.postcode;

  return (
    <div>
      <div className="max-w-6xl mx-auto p-6">
        <div className="mb-6">
          <a href="" className="flex items-center text-green-600 hover:underline">
            <ArrowLeft className="mr-2" size={18} /> Back to Home
          </a>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {/* Order Summary */}
          <div className="md:col-span-2 bg-white p-6 rounded-2xl shadow space-y-6">
            <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
              <Box size={20} /> Order Summary
            </h2>
            {/* Coupon input */}
            <div className="flex items-center gap-2 mb-4">
              <input
                type="text"
                value={coupon}
                onChange={e => setCoupon(e.target.value)}
                placeholder="Coupon code"
                className="px-3 py-2 border rounded-lg shadow-sm w-48"
                disabled={couponApplied}
              />
              <button
                onClick={handleApplyCoupon}
                className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                disabled={couponApplied}
              >
                {couponApplied ? "Applied" : "Apply"}
              </button>
              {couponError && <span className="text-red-500 text-sm ml-2">{couponError}</span>}
              {couponApplied && <span className="text-green-600 text-sm ml-2">Coupon applied!</span>}
            </div>
            <div className="divide-y">
              {cartItems.length === 0 ? (
                <p className="text-gray-500">Your cart is empty.</p>
              ) : (
                cartItems.map((item) => (
                  <div key={item.id} className="flex gap-4 items-center py-4">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-20 h-20 rounded object-cover border"
                    />
                    <div className="flex-1">
                      <h4 className="font-semibold text-sm text-gray-800">{item.title}</h4>
                      <p className="text-xs text-gray-500">{item.category}</p>
                      <div className="text-sm text-green-600 font-semibold">
                        {item.quantity} × {item.newPrice}
                      </div>
                    </div>
                    <div className="text-sm font-bold text-gray-700">
                      ${(
                        item.quantity * parseFloat(item.newPrice.replace("$", ""))
                      ).toFixed(2)}
                    </div>
                  </div>
                ))
              )}
            </div>
            {/* Show discount if applied */}
            {couponApplied && (
              <div className="text-right text-green-600 font-semibold">
                Discount: -${(total * discount).toFixed(2)}
              </div>
            )}
            <div className="text-right font-bold text-xl text-green-700 border-t pt-4">
              Total: ${couponApplied ? (total * (1 - discount)).toFixed(2) : total.toFixed(2)}
            </div>
            {/* Demo Payment Button */}
            <button
              className="mt-6 w-full py-3 bg-blue-600 hover:bg-blue-700 text-white font-semibold rounded-lg flex items-center justify-center gap-2 transition duration-300"
              onClick={handleDemoPayment}
              disabled={!isBillingComplete || cartItems.length === 0}
              type="button"
              aria-label="Pay with Card"
            >
              💳 Pay with Card
            </button>
          </div>

          {/* Billing Form */}
          <div className="bg-white p-6 rounded-2xl shadow space-y-6">
            <h2 className="text-xl font-bold text-gray-800 flex items-center gap-2">
              <User size={20} /> Billing Details
            </h2>

            <div className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <input
                  name="firstName"
                  value={billing.firstName}
                  onChange={handleChange}
                  type="text"
                  placeholder="First name *"
                  className="px-3 py-2 border rounded-lg shadow-sm w-full"
                />
                <input
                  name="lastName"
                  value={billing.lastName}
                  onChange={handleChange}
                  type="text"
                  placeholder="Last name *"
                  className="px-3 py-2 border rounded-lg shadow-sm w-full"
                />
              </div>

              <input
                name="phone"
                value={billing.phone}
                onChange={handleChange}
                type="tel"
                placeholder="Phone *"
                className="w-full px-3 py-2 border rounded-lg shadow-sm"
              />
              <input
                name="email"
                value={billing.email}
                onChange={handleChange}
                type="email"
                placeholder="Email address *"
                className="w-full px-3 py-2 border rounded-lg shadow-sm"
              />
              <input
                name="country"
                value={billing.country}
                onChange={handleChange}
                type="text"
                disabled
                className="w-full px-3 py-2 border rounded-lg shadow-sm"
              />
              <input
                name="city"
                value={billing.city}
                onChange={handleChange}
                type="text"
                placeholder="Town / City *"
                className="w-full px-3 py-2 border rounded-lg shadow-sm"
              />
              <input
                name="address"
                value={billing.address}
                onChange={handleChange}
                type="text"
                placeholder="House number and street name *"
                className="w-full px-3 py-2 border rounded-lg shadow-sm"
              />
              <input
                name="postcode"
                value={billing.postcode}
                onChange={handleChange}
                type="text"
                placeholder="Postcode *"
                className="w-full px-3 py-2 border rounded-lg shadow-sm"
              />

              <div className="space-y-2">
                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    name="createAccount"
                    checked={billing.createAccount}
                    onChange={handleChange}
                  />
                  Create an account? <span className="text-xs text-gray-500">(you'll receive login details via email)</span>
                </label>

                <label className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    name="shipDifferent"
                    checked={billing.shipDifferent}
                    onChange={handleChange}
                  />
                  Ship to a different address?
                </label>
              </div>

              {billing.shipDifferent && (
                <div className="bg-gray-50 p-4 rounded-lg border space-y-3">
                  <h3 className="text-sm font-semibold text-gray-600">Shipping Address</h3>
                  <input
                    name="address"
                    value={billing.shippingAddress.address}
                    onChange={(e) => handleChange(e, "shippingAddress")}
                    type="text"
                    placeholder="Shipping address"
                    className="w-full px-3 py-2 border rounded-lg shadow-sm"
                  />
                  <input
                    name="city"
                    value={billing.shippingAddress.city}
                    onChange={(e) => handleChange(e, "shippingAddress")}
                    type="text"
                    placeholder="Shipping city"
                    className="w-full px-3 py-2 border rounded-lg shadow-sm"
                  />
                  <input
                    name="postcode"
                    value={billing.shippingAddress.postcode}
                    onChange={(e) => handleChange(e, "shippingAddress")}
                    type="text"
                    placeholder="Shipping postcode"
                    className="w-full px-3 py-2 border rounded-lg shadow-sm"
                  />
                </div>
              )}

              <textarea
                name="orderNotes"
                value={billing.orderNotes}
                onChange={handleChange}
                placeholder="Order notes (optional)"
                className="w-full px-3 py-2 border rounded-lg shadow-sm"
                rows={3}
              />

              <div className="flex items-center gap-2 bg-green-50 text-green-800 px-4 py-3 rounded-lg border border-green-200">
                <Truck size={20} />
                <span>Free delivery for orders over $50</span>
              </div>

              <button
                onClick={handlePlaceOrder}
                className="w-full py-3 bg-green-600 hover:bg-green-700 text-white font-semibold rounded-lg flex items-center justify-center gap-2 transition duration-300"
              >
                <BadgeCheck size={18} /> Place Order
              </button>
            </div>
          </div>
        </div>
        {/* Payment Modal */}
        {showPaymentModal && (
          <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
            <div className="bg-white rounded-xl p-8 w-[90%] max-w-md relative shadow-lg flex flex-col items-center">
              {!paymentSuccess ? (
                <>
                  <div className="text-2xl mb-4">Processing Payment...</div>
                  <div className="animate-spin rounded-full h-12 w-12 border-t-4 border-green-600 border-solid mb-4"></div>
                </>
              ) : (
                <>
                  <div className="text-2xl text-green-700 font-bold mb-4">Payment Successful!</div>
                  <div className="mb-4">Thank you for your order. A confirmation email will be sent to you.</div>
                  <button
                    className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
                    onClick={() => { setShowPaymentModal(false); setPaymentSuccess(false); }}
                    type="button"
                  >
                    Close
                  </button>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default Checkout;
