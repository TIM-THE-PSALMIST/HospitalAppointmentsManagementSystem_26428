import api from "../services/hospitalApi";
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

const Login = () => {
  const navigate = useNavigate();
  
  // State for the form and the "2FA" step
  const [step, setStep] = useState(1); // Step 1 = Creds, Step 2 = 2FA
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [code, setCode] = useState("");

  // Handle Initial Login (Step 1)
  const handleLogin = async (e) => {
    e.preventDefault();
    
    // TEMPORARY: Since backend auth endpoints don't exist yet, allow login without backend
    // This is safe because SecurityConfig currently permits all requests
    // TODO: Remove this temporary logic once backend auth is implemented
    
    // Default admin credentials for testing (no backend required)
    const defaultAdmin = {
      email: "admin@hospital.com",
      password: "admin123",
      role: "Admin"
    };

    // Check if using default admin credentials
    if (email === defaultAdmin.email && password === defaultAdmin.password) {
      localStorage.setItem("token", "temp_token_" + Date.now());
      localStorage.setItem("userRole", defaultAdmin.role);
      alert("Login Successful! (Using temporary admin account)");
      navigate("/dashboard");
      return;
    }

    // Try backend authentication if endpoint exists
    try {
      const response = await api.post("/auth/login", { 
          email: email, 
          password: password 
      });

      if (response.status === 200) {
          localStorage.setItem("token", response.data.token);
          localStorage.setItem("userRole", response.data.role); 
          alert("Login Successful!");
          navigate("/dashboard");
      }
    } catch (error) {
      // If backend auth endpoint doesn't exist, show helpful message
      if (error.response?.status === 404 || error.code === 'ERR_NETWORK') {
        alert(`Backend authentication not available yet.\n\nUse default credentials:\nEmail: ${defaultAdmin.email}\nPassword: ${defaultAdmin.password}\n\nOr create an account via Register.`);
      } else {
        console.error("Login failed", error);
        alert("Invalid Credentials or Server Error");
      }
    }
  };

  // Handle 2FA Verification (Step 2)
  const handleVerify2FA = (e) => {
    e.preventDefault();
    // Simulate checking the code
    if (code === "123456") {
      // SAVE ROLE TO LOCAL STORAGE (Simulating Role-Based Auth)
      localStorage.setItem("userRole", "Admin");
      alert("Login Successful! Redirecting...");
      navigate("/dashboard");
    } else {
      alert("Invalid Code! Try 123456");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-lg shadow-lg w-96">
        <h2 className="text-2xl font-bold text-center text-gray-800 mb-6">
          {step === 1 ? "Hospital Login" : "Two-Factor Auth"}
        </h2>

        {/* STEP 1: Email & Password */}
        {step === 1 && (
          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-gray-700">Email Address</label>
              <input
                type="email"
                required
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-gray-700">Password</label>
              <input
                type="password"
                required
                className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </div>
            <button
              type="submit"
              className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
            >
              Next (Verify Identity)
            </button>
            <div className="text-center mt-4 space-y-2">
              <div>
                <Link to="/register" className="text-sm text-blue-500 hover:underline">
                  Don't have an account? Register
                </Link>
              </div>
              <div>
                <Link to="/forgot-password" className="text-sm text-blue-500 hover:underline">
                  Forgot Password?
                </Link>
              </div>
              <div className="mt-3 p-2 bg-yellow-50 border border-yellow-200 rounded text-xs text-yellow-800">
                <strong>Default Admin:</strong><br />
                Email: admin@hospital.com<br />
                Password: admin123
              </div>
            </div>
          </form>
        )}

        {/* STEP 2: 2FA Code Input */}
        {step === 2 && (
          <form onSubmit={handleVerify2FA} className="space-y-4">
            <p className="text-sm text-gray-600 text-center mb-4">
              Enter the 6-digit code sent to your email (Use: 123456)
            </p>
            <div>
              <input
                type="text"
                placeholder="123456"
                maxLength="6"
                className="w-full px-4 py-2 text-center text-xl tracking-widest border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                value={code}
                onChange={(e) => setCode(e.target.value)}
              />
            </div>
            <button
              type="submit"
              className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition"
            >
              Verify & Login
            </button>
            <button
              type="button"
              onClick={() => setStep(1)}
              className="w-full text-gray-500 text-sm mt-2 hover:underline"
            >
              Back to Login
            </button>
          </form>
        )}
      </div>
    </div>
  );
};

export default Login;