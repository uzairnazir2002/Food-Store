import React, { useState } from "react";
import { CheckCircle, Clock, Truck, Package, MapPin, XCircle, Info } from "lucide-react";

const orders = [
  {
    id: "1001",
    date: "2024-05-01",
    status: "Delivered",
    statusHistory: [
      { step: "Placed", date: "2024-05-01 09:00" },
      { step: "Confirmed", date: "2024-05-01 09:30" },
      { step: "Packed", date: "2024-05-01 10:00" },
      { step: "Shipped", date: "2024-05-01 12:00" },
      { step: "Out for Delivery", date: "2024-05-02 08:00" },
      { step: "Delivered", date: "2024-05-02 12:30" },
    ],
    estimatedDelivery: "2024-05-02",
    trackingNumber: "TRACK123456",
    trackingLink: "https://track.example.com/TRACK123456",
    total: "$45.99",
    items: [
      { name: "Fresh Apples", qty: 2 },
      { name: "Organic Bread", qty: 1 },
    ],
    shippingAddress: "123 Main St, Springfield, USA",
  },
  {
    id: "1002",
    date: "2024-04-25",
    status: "Out for Delivery",
    statusHistory: [
      { step: "Placed", date: "2024-04-25 10:00" },
      { step: "Confirmed", date: "2024-04-25 10:30" },
      { step: "Packed", date: "2024-04-25 11:00" },
      { step: "Shipped", date: "2024-04-25 13:00" },
      { step: "Out for Delivery", date: "2024-04-26 08:00" },
    ],
    estimatedDelivery: "2024-04-26",
    trackingNumber: "TRACK654321",
    trackingLink: "https://track.example.com/TRACK654321",
    total: "$23.50",
    items: [
      { name: "Salmon Fillet", qty: 1 },
      { name: "Broccoli", qty: 3 },
    ],
    shippingAddress: "456 Oak Ave, Metropolis, USA",
  },
  {
    id: "1003",
    date: "2024-04-20",
    status: "Cancelled",
    statusHistory: [
      { step: "Placed", date: "2024-04-20 14:00" },
      { step: "Cancelled", date: "2024-04-20 15:00" },
    ],
    estimatedDelivery: null,
    trackingNumber: null,
    trackingLink: null,
    total: "$12.00",
    items: [
      { name: "Bananas", qty: 4 },
    ],
    shippingAddress: "789 Pine Rd, Gotham, USA",
  },
];

const statusSteps = [
  { step: "Placed", icon: <Clock size={18} /> },
  { step: "Confirmed", icon: <CheckCircle size={18} /> },
  { step: "Packed", icon: <Package size={18} /> },
  { step: "Shipped", icon: <Truck size={18} /> },
  { step: "Out for Delivery", icon: <MapPin size={18} /> },
  { step: "Delivered", icon: <CheckCircle size={18} /> },
  { step: "Cancelled", icon: <XCircle size={18} /> },
];

function getStatusStepIndex(status) {
  return statusSteps.findIndex(s => s.step === status);
}

export default function OrderHistory() {
  const [selectedOrder, setSelectedOrder] = useState(null);
  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6 text-green-700">Order History</h1>
      <div className="space-y-6">
        {orders.map((order) => {
          const currentStep = getStatusStepIndex(order.status);
          return (
            <div key={order.id} className="border rounded-lg p-4 shadow-sm bg-white">
              <div className="flex justify-between items-center mb-2">
                <span className="font-semibold">Order #{order.id}</span>
                <span className={`px-2 py-1 rounded text-xs font-medium ${order.status === 'Delivered' ? 'bg-green-100 text-green-700' : order.status === 'Cancelled' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'}`}>{order.status}</span>
              </div>
              <div className="text-sm text-gray-500 mb-2">{order.date}</div>
              {/* Order Tracking Progress Bar */}
              <div className="flex items-center mb-2 overflow-x-auto">
                {statusSteps.map((stepObj, idx) => {
                  const isCompleted = idx < currentStep && order.status !== "Cancelled";
                  const isActive = idx === currentStep;
                  const isCancelled = order.status === "Cancelled" && stepObj.step === "Cancelled";
                  // Only show steps up to Delivered or Cancelled
                  if (
                    getStatusStepIndex("Delivered") < idx &&
                    !isCancelled
                  )
                    return null;
                  if (
                    order.status === "Cancelled" && !isCancelled && idx > getStatusStepIndex("Placed")
                  )
                    return null;
                  return (
                    <React.Fragment key={stepObj.step}>
                      <div className="flex flex-col items-center min-w-[70px]">
                        <div className={`w-7 h-7 rounded-full flex items-center justify-center text-xs font-bold border-2 mb-1 ${isCompleted ? 'bg-green-500 text-white border-green-500' : isActive ? (isCancelled ? 'bg-red-500 text-white border-red-500' : 'bg-yellow-400 text-white border-yellow-400') : 'bg-gray-200 text-gray-400 border-gray-300'}`}>{stepObj.icon}</div>
                        <span className={`text-xs text-center ${isCompleted || isActive ? (isCancelled ? 'text-red-700 font-semibold' : 'text-green-700 font-semibold') : 'text-gray-400'}`}>{stepObj.step}</span>
                        {/* Timestamp */}
                        <span className="text-[10px] text-gray-400 mt-0.5">
                          {order.statusHistory.find(s => s.step === stepObj.step)?.date || ""}
                        </span>
                      </div>
                      {idx < statusSteps.length - 1 && getStatusStepIndex("Delivered") > idx && (
                        <div className={`flex-1 h-1 mx-1 ${isCompleted ? 'bg-green-500' : isCancelled ? 'bg-red-300' : 'bg-gray-200'}`}></div>
                      )}
                    </React.Fragment>
                  );
                })}
              </div>
              {/* Estimated Delivery and Tracking */}
              {order.estimatedDelivery && (
                <div className="text-xs text-gray-600 mb-1 flex items-center gap-2">
                  <Info size={14} className="text-green-600" />
                  Estimated Delivery: <span className="font-semibold text-green-700">{order.estimatedDelivery}</span>
                </div>
              )}
              {order.trackingNumber && order.trackingLink && (
                <div className="text-xs text-gray-600 mb-1 flex items-center gap-2">
                  <Truck size={14} className="text-green-600" />
                  Tracking: <a href={order.trackingLink} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">{order.trackingNumber}</a>
                </div>
              )}
              <ul className="text-sm mb-2">
                {order.items.map((item, idx) => (
                  <li key={idx}>{item.qty} × {item.name}</li>
                ))}
              </ul>
              <div className="font-bold text-right">Total: {order.total}</div>
              <button
                className="mt-2 text-xs text-green-700 underline hover:text-green-900"
                onClick={() => setSelectedOrder(order)}
              >
                View Details
              </button>
            </div>
          );
        })}
      </div>
      {/* Order Details Modal */}
      {selectedOrder && (
        <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl p-6 w-[90%] max-w-md relative shadow-lg">
            <button
              onClick={() => setSelectedOrder(null)}
              className="absolute top-2 right-2 text-gray-400 hover:text-black"
            >
              <XCircle size={22} />
            </button>
            <h2 className="text-lg font-bold mb-2">Order #{selectedOrder.id} Details</h2>
            <div className="text-xs text-gray-500 mb-2">Placed: {selectedOrder.date}</div>
            <div className="mb-2">
              <span className="font-semibold">Shipping Address:</span>
              <div className="text-sm text-gray-700">{selectedOrder.shippingAddress}</div>
            </div>
            <div className="mb-2">
              <span className="font-semibold">Items:</span>
              <ul className="text-sm">
                {selectedOrder.items.map((item, idx) => (
                  <li key={idx}>{item.qty} × {item.name}</li>
                ))}
              </ul>
            </div>
            <div className="mb-2">
              <span className="font-semibold">Order Status:</span>
              <span className={`ml-2 px-2 py-1 rounded text-xs font-medium ${selectedOrder.status === 'Delivered' ? 'bg-green-100 text-green-700' : selectedOrder.status === 'Cancelled' ? 'bg-red-100 text-red-700' : 'bg-yellow-100 text-yellow-700'}`}>{selectedOrder.status}</span>
            </div>
            {selectedOrder.estimatedDelivery && (
              <div className="mb-2 text-xs text-gray-600 flex items-center gap-2">
                <Info size={14} className="text-green-600" />
                Estimated Delivery: <span className="font-semibold text-green-700">{selectedOrder.estimatedDelivery}</span>
              </div>
            )}
            {selectedOrder.trackingNumber && selectedOrder.trackingLink && (
              <div className="mb-2 text-xs text-gray-600 flex items-center gap-2">
                <Truck size={14} className="text-green-600" />
                Tracking: <a href={selectedOrder.trackingLink} target="_blank" rel="noopener noreferrer" className="text-blue-600 underline">{selectedOrder.trackingNumber}</a>
              </div>
            )}
            <div className="font-bold text-right mt-4">Total: {selectedOrder.total}</div>
          </div>
        </div>
      )}
    </div>
  );
} 