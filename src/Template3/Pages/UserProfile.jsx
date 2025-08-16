import React, { useState } from "react";

const initialProfile = {
  name: "Jane Doe",
  email: "jane.doe@email.com",
  addresses: [
    { id: 1, label: "Home", address: "123 Main St, Food City, 12345" },
  ],
  profilePic: null,
};

export default function UserProfile() {
  const [profile, setProfile] = useState(initialProfile);
  const [editing, setEditing] = useState(false);
  const [form, setForm] = useState(profile);
  const [addressForm, setAddressForm] = useState({ label: "", address: "" });
  const [editingAddressId, setEditingAddressId] = useState(null);
  const [passwordForm, setPasswordForm] = useState({ current: "", new: "", confirm: "" });
  const [feedback, setFeedback] = useState("");

  // Profile picture upload
  const handlePicChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (ev) => {
        setForm({ ...form, profilePic: ev.target.result });
      };
      reader.readAsDataURL(file);
    }
  };

  // Address management
  const handleAddAddress = () => {
    if (!addressForm.label || !addressForm.address) return;
    setForm({
      ...form,
      addresses: [
        ...form.addresses,
        { id: Date.now(), label: addressForm.label, address: addressForm.address },
      ],
    });
    setAddressForm({ label: "", address: "" });
  };
  const handleEditAddress = (addr) => {
    setEditingAddressId(addr.id);
    setAddressForm({ label: addr.label, address: addr.address });
  };
  const handleSaveAddress = () => {
    setForm({
      ...form,
      addresses: form.addresses.map((a) =>
        a.id === editingAddressId ? { ...a, ...addressForm } : a
      ),
    });
    setEditingAddressId(null);
    setAddressForm({ label: "", address: "" });
  };
  const handleDeleteAddress = (id) => {
    setForm({
      ...form,
      addresses: form.addresses.filter((a) => a.id !== id),
    });
  };

  // Profile save
  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };
  const handleSave = () => {
    setProfile(form);
    setEditing(false);
    setFeedback("Profile updated successfully!");
    setTimeout(() => setFeedback(""), 2000);
  };

  // Password change (demo only)
  const handlePasswordChange = (e) => {
    setPasswordForm({ ...passwordForm, [e.target.name]: e.target.value });
  };
  const handlePasswordSave = () => {
    if (!passwordForm.current || !passwordForm.new || !passwordForm.confirm) {
      setFeedback("Please fill in all password fields.");
      return;
    }
    if (passwordForm.new !== passwordForm.confirm) {
      setFeedback("New passwords do not match.");
      return;
    }
    setFeedback("Password changed successfully!");
    setPasswordForm({ current: "", new: "", confirm: "" });
    setTimeout(() => setFeedback(""), 2000);
  };

  return (
    <div className="max-w-xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-6 text-green-700">My Account</h1>
      <div className="bg-white rounded-lg shadow p-6">
        {feedback && <div className="mb-4 text-green-700 font-semibold">{feedback}</div>}
        {editing ? (
          <>
            {/* Profile Picture */}
            <div className="mb-4 flex items-center gap-4">
              <div>
                <img
                  src={form.profilePic || "https://ui-avatars.com/api/?name=" + encodeURIComponent(form.name)}
                  alt="Profile"
                  className="w-16 h-16 rounded-full object-cover border"
                />
              </div>
              <div>
                <input type="file" accept="image/*" onChange={handlePicChange} />
              </div>
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Name</label>
              <input
                type="text"
                name="name"
                value={form.name}
                onChange={handleChange}
                className="border rounded px-3 py-2 w-full"
              />
            </div>
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Email</label>
              <input
                type="email"
                name="email"
                value={form.email}
                onChange={handleChange}
                className="border rounded px-3 py-2 w-full"
                readOnly
              />
              <span className="text-xs text-gray-400">(Email cannot be changed)</span>
            </div>
            {/* Addresses */}
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Addresses</label>
              <ul className="mb-2">
                {form.addresses.map((addr) => (
                  <li key={addr.id} className="flex items-center gap-2 mb-1">
                    <span className="font-semibold">{addr.label}:</span>
                    <span>{addr.address}</span>
                    <button className="text-xs text-blue-600 underline" onClick={() => handleEditAddress(addr)}>Edit</button>
                    <button className="text-xs text-red-500 underline" onClick={() => handleDeleteAddress(addr.id)}>Delete</button>
                  </li>
                ))}
              </ul>
              {editingAddressId ? (
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    placeholder="Label"
                    value={addressForm.label}
                    onChange={e => setAddressForm({ ...addressForm, label: e.target.value })}
                    className="border rounded px-2 py-1 w-1/3"
                  />
                  <input
                    type="text"
                    placeholder="Address"
                    value={addressForm.address}
                    onChange={e => setAddressForm({ ...addressForm, address: e.target.value })}
                    className="border rounded px-2 py-1 w-2/3"
                  />
                  <button className="text-xs text-green-700 underline" onClick={handleSaveAddress}>Save</button>
                  <button className="text-xs text-gray-500 underline" onClick={() => { setEditingAddressId(null); setAddressForm({ label: "", address: "" }); }}>Cancel</button>
                </div>
              ) : (
                <div className="flex gap-2 mb-2">
                  <input
                    type="text"
                    placeholder="Label"
                    value={addressForm.label}
                    onChange={e => setAddressForm({ ...addressForm, label: e.target.value })}
                    className="border rounded px-2 py-1 w-1/3"
                  />
                  <input
                    type="text"
                    placeholder="Address"
                    value={addressForm.address}
                    onChange={e => setAddressForm({ ...addressForm, address: e.target.value })}
                    className="border rounded px-2 py-1 w-2/3"
                  />
                  <button className="text-xs text-green-700 underline" onClick={handleAddAddress}>Add</button>
                </div>
              )}
            </div>
            <button
              onClick={handleSave}
              className="bg-green-700 text-white px-4 py-2 rounded hover:bg-green-800"
            >
              Save
            </button>
          </>
        ) : (
          <>
            {/* Profile Picture */}
            <div className="mb-4 flex items-center gap-4">
              <img
                src={profile.profilePic || "https://ui-avatars.com/api/?name=" + encodeURIComponent(profile.name)}
                alt="Profile"
                className="w-16 h-16 rounded-full object-cover border"
              />
            </div>
            <div className="mb-4">
              <span className="block text-sm font-medium mb-1">Name</span>
              <span>{profile.name}</span>
            </div>
            <div className="mb-4">
              <span className="block text-sm font-medium mb-1">Email</span>
              <span>{profile.email}</span>
            </div>
            {/* Addresses */}
            <div className="mb-4">
              <span className="block text-sm font-medium mb-1">Addresses</span>
              <ul>
                {profile.addresses.map((addr) => (
                  <li key={addr.id} className="mb-1">
                    <span className="font-semibold">{addr.label}:</span> {addr.address}
                  </li>
                ))}
              </ul>
            </div>
            <button
              onClick={() => setEditing(true)}
              className="bg-green-700 text-white px-4 py-2 rounded hover:bg-green-800"
            >
              Edit
            </button>
          </>
        )}
        {/* Change Password Section */}
        <div className="mt-8 border-t pt-6">
          <h2 className="text-lg font-semibold mb-4">Change Password</h2>
          <div className="mb-2">
            <input
              type="password"
              name="current"
              value={passwordForm.current}
              onChange={handlePasswordChange}
              placeholder="Current password"
              className="border rounded px-3 py-2 w-full mb-2"
            />
            <input
              type="password"
              name="new"
              value={passwordForm.new}
              onChange={handlePasswordChange}
              placeholder="New password"
              className="border rounded px-3 py-2 w-full mb-2"
            />
            <input
              type="password"
              name="confirm"
              value={passwordForm.confirm}
              onChange={handlePasswordChange}
              placeholder="Confirm new password"
              className="border rounded px-3 py-2 w-full"
            />
          </div>
          <button
            onClick={handlePasswordSave}
            className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
          >
            Change Password
          </button>
        </div>
      </div>
    </div>
  );
} 