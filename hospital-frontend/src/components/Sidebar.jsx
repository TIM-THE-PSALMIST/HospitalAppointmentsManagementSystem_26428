import { Link, useLocation } from "react-router-dom";
import { FaHome, FaUserMd, FaCalendarAlt, FaUsers, FaUserCog, FaBuilding } from "react-icons/fa";

const Sidebar = () => {
  const userRole = localStorage.getItem("userRole");
  const location = useLocation(); // We use this to know which page is active

  // Helper to check if link is active
  const isActive = (path) => location.pathname === path;

  // Common styling for links
  const linkClasses = (path) =>
    `flex items-center px-6 py-4 transition-all duration-200 border-l-4 cursor-pointer ${
      isActive(path)
        ? "bg-gray-800 border-blue-500 text-blue-400" // ACTIVE STATE: Blue border + lighter text
        : "border-transparent text-gray-400 hover:bg-gray-800 hover:text-white" // INACTIVE STATE
    }`;

  return (
    <div className="w-64 bg-gradient-to-b from-gray-900 to-gray-800 text-white h-screen fixed left-0 top-0 flex flex-col hidden md:flex shadow-2xl z-40">
      {/* 1. Header with Gradient Text */}
      <div className="p-6 text-center border-b border-gray-700 bg-gray-900 flex-shrink-0">
        <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-teal-400 bg-clip-text text-transparent">
          MediCare+
        </h1>
        <p className="text-xs text-gray-400 mt-1 uppercase tracking-widest">Admin Portal</p>
      </div>

      {/* Navigation Links - Scrollable */}
      <ul className="mt-6 space-y-1 px-2 flex-1 overflow-y-auto pb-24">
        <li>
          <Link to="/dashboard" className={linkClasses("/dashboard") + " cursor-pointer"}>
            <FaHome className="mr-3 text-lg" /> Dashboard
          </Link>
        </li>

        {userRole === "Admin" && (
          <>
            <li>
              <Link to="/departments" className={linkClasses("/departments") + " cursor-pointer"}>
                <FaBuilding className="mr-3 text-lg" /> Departments
              </Link>
            </li>
            <li>
              <Link to="/doctors" className={linkClasses("/doctors") + " cursor-pointer"}>
                <FaUserMd className="mr-3 text-lg" /> Doctors
              </Link>
            </li>
          </>
        )}

        <li>
          <Link to="/appointments" className={linkClasses("/appointments") + " cursor-pointer"}>
            <FaCalendarAlt className="mr-3 text-lg" /> Appointments
          </Link>
        </li>

        <li>
          <Link to="/patients" className={linkClasses("/patients") + " cursor-pointer"}>
            <FaUsers className="mr-3 text-lg" /> Patients
          </Link>
        </li>

        <li>
          <Link to="/profile" className={linkClasses("/profile") + " cursor-pointer"}>
            <FaUserCog className="mr-3 text-lg" /> Profile
          </Link>
        </li>
      </ul>

      {/* Logout Button at Bottom - Fixed */}
      <div className="p-4 border-t border-gray-700 bg-gray-900 flex-shrink-0">
        <button
          onClick={() => {
            localStorage.removeItem("token");
            localStorage.removeItem("userRole");
            window.location.href = "/login";
          }}
          className="w-full px-4 py-2 bg-red-600 hover:bg-red-700 text-white rounded-lg transition-all duration-200 flex items-center justify-center font-medium shadow-md hover:shadow-lg cursor-pointer"
        >
          Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;