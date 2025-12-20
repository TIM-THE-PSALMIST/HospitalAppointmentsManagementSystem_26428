import React, { useState, useEffect } from "react";
import { FaUser, FaEnvelope, FaPhone, FaEdit, FaSave, FaTimes, FaShieldAlt, FaCalendarAlt } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const navigate = useNavigate();
  const [isEditing, setIsEditing] = useState(false);
  const [user, setUser] = useState({
    name: "Admin User",
    email: "admin@hospital.com",
    phone: "+250 788 123 456",
    role: localStorage.getItem("userRole") || "Admin",
    joinDate: "2024-01-15"
  });

  const [formData, setFormData] = useState({ ...user });

  useEffect(() => {
    // In a real app, you would fetch user data from the API
    // For now, we'll use localStorage data
    const role = localStorage.getItem("userRole") || "Admin";
    setUser(prev => ({ ...prev, role }));
    setFormData(prev => ({ ...prev, role }));
  }, []);

  const handleEdit = () => {
    setIsEditing(true);
    setFormData({ ...user });
  };

  const handleCancel = () => {
    setIsEditing(false);
    setFormData({ ...user });
  };

  const handleSave = () => {
    // In a real app, you would update via API
    setUser({ ...formData });
    setIsEditing(false);
    alert("Profile updated successfully!");
  };

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("userRole");
    navigate("/login");
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-8 rounded-xl shadow-lg">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold mb-2">User Profile</h1>
            <p className="text-blue-100">Manage your account settings</p>
          </div>
          <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center">
            <FaUser className="text-blue-600 text-4xl" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-xl font-bold text-gray-800">Personal Information</h2>
              {!isEditing ? (
                <button
                  onClick={handleEdit}
                  className="flex items-center space-x-2 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition"
                >
                  <FaEdit /> <span>Edit</span>
                </button>
              ) : (
                <div className="flex space-x-2">
                  <button
                    onClick={handleSave}
                    className="flex items-center space-x-2 px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition"
                  >
                    <FaSave /> <span>Save</span>
                  </button>
                  <button
                    onClick={handleCancel}
                    className="flex items-center space-x-2 px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition"
                  >
                    <FaTimes /> <span>Cancel</span>
                  </button>
                </div>
              )}
            </div>

            <div className="space-y-4">
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Full Name</label>
                {isEditing ? (
                  <input
                    type="text"
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                  />
                ) : (
                  <p className="text-gray-600 flex items-center">
                    <FaUser className="mr-2 text-gray-400" />
                    {user.name}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Email Address</label>
                {isEditing ? (
                  <input
                    type="email"
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  />
                ) : (
                  <p className="text-gray-600 flex items-center">
                    <FaEnvelope className="mr-2 text-gray-400" />
                    {user.email}
                  </p>
                )}
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Phone Number</label>
                {isEditing ? (
                  <input
                    type="tel"
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                ) : (
                  <p className="text-gray-600 flex items-center">
                    <FaPhone className="mr-2 text-gray-400" />
                    {user.phone}
                  </p>
                )}
              </div>
            </div>
          </div>

          {/* Security Settings */}
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
              <FaShieldAlt className="mr-2 text-blue-500" />
              Security Settings
            </h2>
            <div className="space-y-4">
              <button className="w-full px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition text-left">
                Change Password
              </button>
              <button className="w-full px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 transition text-left">
                Enable Two-Factor Authentication
              </button>
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Account Info */}
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Account Information</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Role</span>
                <span className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm font-semibold flex items-center">
                  <FaShieldAlt className="mr-1" />
                  {user.role}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Member Since</span>
                <span className="text-gray-800 font-semibold flex items-center">
                  <FaCalendarAlt className="mr-1 text-gray-400" />
                  {new Date(user.joinDate).toLocaleDateString()}
                </span>
              </div>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="bg-white p-6 rounded-xl shadow-lg">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Quick Actions</h3>
            <div className="space-y-2">
              <button className="w-full px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition text-left">
                View Appointments
              </button>
              <button className="w-full px-4 py-2 bg-green-500 text-white rounded-lg hover:bg-green-600 transition text-left">
                Download Reports
              </button>
              <button
                onClick={handleLogout}
                className="w-full px-4 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition text-left"
              >
                Logout
              </button>
            </div>
          </div>

          {/* Statistics */}
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-xl shadow-lg border border-blue-200">
            <h3 className="text-lg font-bold text-gray-800 mb-4">Your Statistics</h3>
            <div className="space-y-3">
              <div className="flex justify-between">
                <span className="text-gray-600">Total Appointments</span>
                <span className="font-bold text-gray-800">0</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Patients Managed</span>
                <span className="font-bold text-gray-800">0</span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-600">Active Sessions</span>
                <span className="font-bold text-green-600">1</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;