import React, { useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import api, { getProvinces, getLocationChildren } from "../services/hospitalApi";

const Register = () => {
  const navigate = useNavigate();

  // 1. User Data State
  const [formData, setFormData] = useState({
    firstName: "", lastName: "", email: "", password: "",
    provinceId: "", districtId: "", sectorId: "", cellId: "", villageId: ""
  });

  // 2. Location Lists State (to populate dropdowns)
  const [provinces, setProvinces] = useState([]);
  const [districts, setDistricts] = useState([]);
  const [sectors, setSectors] = useState([]);
  const [cells, setCells] = useState([]);
  const [villages, setVillages] = useState([]);

  // 3. Load Provinces on Page Load
  useEffect(() => {
    // In a real scenario, you'd fetch from API. 
    // If backend isn't ready, you can hardcode provinces here to test UI.
    // getProvinces().then(res => setProvinces(res.data));
    
    // MOCK DATA FOR UI TESTING (Remove this when backend connects)
    setProvinces([{ id: 1, name: "Kigali City" }, { id: 2, name: "Northern Province" }]);
  }, []);

  // 4. Handlers for Cascading Logic
  const handleProvinceChange = async (e) => {
    const id = e.target.value;
    setFormData({ ...formData, provinceId: id, districtId: "", sectorId: "", cellId: "", villageId: "" });
    
    // Fetch Districts for this Province
    // const res = await getLocationChildren(id); setDistricts(res.data);
    
    // Mock Data
    if(id === "1") setDistricts([{ id: 10, name: "Gasabo" }, { id: 11, name: "Kicukiro" }]);
  };

  const handleDistrictChange = async (e) => {
    const id = e.target.value;
    setFormData({ ...formData, districtId: id, sectorId: "", cellId: "", villageId: "" });
    // const res = await getLocationChildren(id); setSectors(res.data);
    if(id === "10") setSectors([{ id: 100, name: "Kacyiru" }, { id: 101, name: "Remera" }]);
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
      await api.post("/auth/register", formData);
      alert("Account created! Please login.");
      navigate("/login");
    } catch (error) {
      alert("Registration failed.");
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 to-indigo-100 py-10">
      <div className="bg-white p-8 rounded-xl shadow-2xl w-full max-w-2xl border-t-4 border-blue-600">
        <h2 className="text-3xl font-bold text-gray-800 mb-6 text-center">Create Patient Account</h2>
        
        <form onSubmit={handleRegister} className="space-y-6">
          {/* Section: Personal Info */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input placeholder="First Name" className="input-field" onChange={e => setFormData({...formData, firstName: e.target.value})} />
            <input placeholder="Last Name" className="input-field" onChange={e => setFormData({...formData, lastName: e.target.value})} />
          </div>
          <input type="email" placeholder="Email Address" className="input-field w-full" onChange={e => setFormData({...formData, email: e.target.value})} />
          <input type="password" placeholder="Password" className="input-field w-full" onChange={e => setFormData({...formData, password: e.target.value})} />

          {/* Section: Rwanda Location Structure */}
          <div className="bg-gray-50 p-4 rounded-lg border border-gray-200">
            <h3 className="text-sm font-semibold text-gray-500 uppercase tracking-wider mb-3">Residential Location</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
              {/* Province */}
              <select className="select-field" onChange={handleProvinceChange}>
                <option value="">Select Province</option>
                {provinces.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
              </select>

              {/* District */}
              <select className="select-field" onChange={handleDistrictChange} disabled={!formData.provinceId}>
                <option value="">Select District</option>
                {districts.map(d => <option key={d.id} value={d.id}>{d.name}</option>)}
              </select>

              {/* Sector (Add Cell/Village similarly) */}
              <select className="select-field" onChange={(e) => setFormData({...formData, sectorId: e.target.value})} disabled={!formData.districtId}>
                <option value="">Select Sector</option>
                {sectors.map(s => <option key={s.id} value={s.id}>{s.name}</option>)}
              </select>
            </div>
          </div>

          <button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 rounded-lg transition shadow-lg">
            Register
          </button>
        </form>
        
        <div className="mt-4 text-center">
          <Link to="/login" className="text-blue-500 hover:underline">Already have an account? Login</Link>
        </div>
      </div>
    </div>
  );
};

export default Register;