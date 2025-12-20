import React, { useState, useEffect } from "react";
import { FaSearch, FaBell, FaUserCircle } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import { getPatients, getDoctors, getAppointments, extractData } from "../services/hospitalApi"; 

const Topbar = () => {
  const [query, setQuery] = useState("");
  const [results, setResults] = useState([]);
  const [searchData, setSearchData] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    fetchSearchData();
  }, []);

  const fetchSearchData = async () => {
    try {
      const [patientsRes, doctorsRes, appointmentsRes] = await Promise.all([
        getPatients().catch(() => ({ data: [] })),
        getDoctors().catch(() => ({ data: [] })),
        getAppointments().catch(() => ({ data: [] }))
      ]);

      const patientsArr = extractData(patientsRes);
      const doctorsArr = extractData(doctorsRes);
      const appointmentsArr = extractData(appointmentsRes);

      const patients = patientsArr.map(p => ({
        id: p.id,
        name: `${p.firstName} ${p.lastName}`,
        type: "Patient",
        detail: p.email || p.phoneNumber || "",
        route: "/patients"
      }));

      const doctors = doctorsArr.map(d => ({
        id: d.id,
        name: `Dr. ${d.firstName} ${d.lastName}`,
        type: "Doctor",
        detail: d.specialization || "",
        route: "/doctors"
      }));

      const appointments = appointmentsArr.map(a => ({
        id: a.id,
        name: `Appointment #${a.id}`,
        type: "Appointment",
        detail: a.reason || (a.appointmentDateTime ? new Date(a.appointmentDateTime).toLocaleDateString() : ""),
        route: "/appointments"
      }));

      setSearchData([...patients, ...doctors, ...appointments]);
    } catch (error) {
      console.error("Error fetching search data:", error);
    }
  }; 

  // Handle Search Input
  const handleSearch = (e) => {
    const value = e.target.value;
    setQuery(value);

    if (value.length > 0) {
      const filtered = searchData.filter((item) =>
        item.name.toLowerCase().includes(value.toLowerCase()) ||
        (item.detail || "").toLowerCase().includes(value.toLowerCase())
      ).slice(0, 5); // Limit to 5 results
      setResults(filtered);
    } else {
      setResults([]);
    }
  };

  // Handle Clicking a Result
  const handleResultClick = (item) => {
    setQuery("");
    setResults([]);
    navigate(item.route);
  };

  return (
    <div className="h-16 bg-white border-b border-gray-200 shadow-md flex items-center justify-between px-8 fixed top-0 right-0 left-0 md:left-64 z-30 transition-all">  
      {/* 1. Global Search Bar */}
      <div className="relative w-96">
        <div className="flex items-center border rounded-full px-4 py-2 bg-gray-100 focus-within:ring-2 focus-within:ring-blue-400">
          <FaSearch className="text-gray-500 mr-2" />
          <input
            type="text"
            placeholder="Search patients, doctors, appointments..."
            className="bg-transparent outline-none w-full text-sm"
            value={query}
            onChange={handleSearch}
          />
        </div>

        {/* 2. Search Results Dropdown */}
        {results.length > 0 && (
          <div className="absolute top-12 left-0 w-full bg-white shadow-xl rounded-lg border overflow-hidden z-50">
            {results.map((item, index) => (
              <div
                key={index}
                onClick={() => handleResultClick(item)}
                className="p-3 hover:bg-gray-100 cursor-pointer border-b last:border-none flex justify-between items-center"
              >
                <div>
                  <p className="font-semibold text-gray-800">{item.name}</p>
                  <p className="text-xs text-gray-500">{item.detail}</p>
                </div>
                <span className="text-xs font-bold px-2 py-1 rounded bg-blue-100 text-blue-600">
                  {item.type}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* User Actions */}
      <div className="flex items-center space-x-4">
        <FaBell className="text-gray-600 text-xl cursor-pointer hover:text-blue-500" />
        <div className="flex items-center space-x-2 cursor-pointer">
          <FaUserCircle className="text-3xl text-gray-600" />
          <span className="font-semibold text-gray-700 hidden sm:block">Admin</span>
        </div>
      </div>
    </div>
  );
};

export default Topbar;