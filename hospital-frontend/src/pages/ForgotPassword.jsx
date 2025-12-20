import React from "react";
import { Link } from "react-router-dom";

const ForgotPassword = () => {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-lg w-96 text-center">
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Reset Password</h2>
        <p className="text-gray-600 mb-6">Enter your email to receive a reset link.</p>
        <input type="email" placeholder="email@example.com" className="w-full px-4 py-2 border rounded-lg mb-4" />
        <button className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700">
          Send Reset Link
        </button>
        <div className="mt-4">
          <Link to="/login" className="text-sm text-blue-500 hover:underline">Back to Login</Link>
        </div>
      </div>
    </div>
  );
};

export default ForgotPassword;