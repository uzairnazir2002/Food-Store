import React, { useState } from "react";

const mockProducts = [
  { id: 1, name: "Fresh Apples", price: "$2.99", stock: 120 },
  { id: 2, name: "Organic Bread", price: "$3.50", stock: 40 },
];
const mockOrders = [
  { id: 1001, customer: "Jane Doe", total: "$45.99", status: "Delivered" },
  { id: 1002, customer: "John Smith", total: "$23.50", status: "Out for Delivery" },
];
const mockUsers = [
  { id: 1, name: "Jane Doe", email: "jane.doe@email.com" },
  { id: 2, name: "John Smith", email: "john.smith@email.com" },
];

const tabs = ["Products", "Orders", "Users"];

export default function AdminDashboard() {
  const [activeTab, setActiveTab] = useState("Products");
  return (
    <div className="max-w-5xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6 text-green-700">Admin Dashboard</h1>
      <div className="flex gap-4 mb-6">
        {tabs.map((tab) => (
          <button
            key={tab}
            className={`px-4 py-2 rounded font-semibold ${activeTab === tab ? "bg-green-700 text-white" : "bg-gray-100 text-green-700"}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>
      {/* Products Tab */}
      {activeTab === "Products" && (
        <div>
          <h2 className="text-lg font-semibold mb-2">Products</h2>
          <table className="w-full border mb-4">
            <thead>
              <tr className="bg-green-100">
                <th className="p-2 text-left">Name</th>
                <th className="p-2 text-left">Price</th>
                <th className="p-2 text-left">Stock</th>
                <th className="p-2 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {mockProducts.map((p) => (
                <tr key={p.id} className="border-t">
                  <td className="p-2">{p.name}</td>
                  <td className="p-2">{p.price}</td>
                  <td className="p-2">{p.stock}</td>
                  <td className="p-2">
                    <button className="text-xs text-blue-600 underline mr-2">Edit</button>
                    <button className="text-xs text-red-500 underline">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <button className="bg-green-600 text-white px-4 py-2 rounded">Add Product</button>
        </div>
      )}
      {/* Orders Tab */}
      {activeTab === "Orders" && (
        <div>
          <h2 className="text-lg font-semibold mb-2">Orders</h2>
          <table className="w-full border mb-4">
            <thead>
              <tr className="bg-green-100">
                <th className="p-2 text-left">Order #</th>
                <th className="p-2 text-left">Customer</th>
                <th className="p-2 text-left">Total</th>
                <th className="p-2 text-left">Status</th>
                <th className="p-2 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {mockOrders.map((o) => (
                <tr key={o.id} className="border-t">
                  <td className="p-2">{o.id}</td>
                  <td className="p-2">{o.customer}</td>
                  <td className="p-2">{o.total}</td>
                  <td className="p-2">{o.status}</td>
                  <td className="p-2">
                    <button className="text-xs text-green-700 underline">View</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {/* Users Tab */}
      {activeTab === "Users" && (
        <div>
          <h2 className="text-lg font-semibold mb-2">Users</h2>
          <table className="w-full border mb-4">
            <thead>
              <tr className="bg-green-100">
                <th className="p-2 text-left">Name</th>
                <th className="p-2 text-left">Email</th>
                <th className="p-2 text-left">Actions</th>
              </tr>
            </thead>
            <tbody>
              {mockUsers.map((u) => (
                <tr key={u.id} className="border-t">
                  <td className="p-2">{u.name}</td>
                  <td className="p-2">{u.email}</td>
                  <td className="p-2">
                    <button className="text-xs text-blue-600 underline mr-2">Edit</button>
                    <button className="text-xs text-red-500 underline">Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <button className="bg-green-600 text-white px-4 py-2 rounded">Add User</button>
        </div>
      )}
    </div>
  );
} 