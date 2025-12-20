import { Outlet } from "react-router-dom";
import Sidebar from "../components/Sidebar";
import Topbar from "../components/Topbar";
import Footer from "../components/Footer";

const MainLayout = () => {
  return (
    <div className="flex bg-gray-50 min-h-screen w-full">
      {/* Sidebar (Fixed to left) */}
      <Sidebar />

      {/* Main Content Wrapper */}
      <div className="flex-1 flex flex-col md:ml-64 transition-all duration-300 relative min-h-screen">
        
        {/* Topbar (Fixed at the top) */}
        <Topbar />

        {/* Dynamic Page Content */}
        {/* mt-16 pushes content down so it's not hidden behind the Topbar */}
        <main className="p-6 mt-16 flex-grow relative z-10">
          <Outlet /> 
        </main>

        {/* Footer */}
        <Footer />
      </div>
    </div>
  );
};

export default MainLayout;