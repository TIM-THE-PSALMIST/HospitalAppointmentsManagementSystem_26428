import React, { useState, useEffect } from 'react';
import { FaUserMd, FaUsers, FaCalendarCheck, FaBuilding } from 'react-icons/fa';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { getDoctors, getPatients, getAppointments, getDepartments, extractData } from '../services/hospitalApi';

const Dashboard = () => {
  const [stats, setStats] = useState({
    doctors: 0,
    patients: 0,
    appointments: 0,
    departments: 0
  });
  const [appointmentData, setAppointmentData] = useState([]);
  const [statusData, setStatusData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchDashboardData();
  }, []);

  const fetchDashboardData = async () => {
    try {
      setLoading(true);
      const [doctorsRes, patientsRes, appointmentsRes, departmentsRes] = await Promise.all([
        getDoctors(),
        getPatients(),
        getAppointments(),
        getDepartments()
      ]);

      // Handle paginated responses (Spring Boot returns {content: [...]})
      const doctors = extractData(doctorsRes);
      const patients = extractData(patientsRes);
      const appointments = extractData(appointmentsRes);
      const departments = extractData(departmentsRes);

      // Calculate statistics
      setStats({
        doctors: doctors.length,
        patients: patients.length,
        appointments: appointments.length,
        departments: departments.length
      });

      // Process appointment data for chart (last 6 months)
      const now = new Date();
      const monthlyData = [];
      for (let i = 5; i >= 0; i--) {
        const date = new Date(now.getFullYear(), now.getMonth() - i, 1);
        const monthName = date.toLocaleDateString('en-US', { month: 'short' });
        const monthAppointments = appointments.filter(apt => {
          const aptDate = new Date(apt.appointmentDateTime);
          return aptDate.getMonth() === date.getMonth() && aptDate.getFullYear() === date.getFullYear();
        }).length;
        
        const monthPatients = [...new Set(
          appointments
            .filter(apt => {
              const aptDate = new Date(apt.appointmentDateTime);
              return aptDate.getMonth() === date.getMonth() && aptDate.getFullYear() === date.getFullYear();
            })
            .map(apt => apt.patient?.id)
        )].length;

        monthlyData.push({
          name: monthName,
          appointments: monthAppointments,
          patients: monthPatients
        });
      }
      setAppointmentData(monthlyData);

      // Process status data for pie chart
      const statusCounts = {};
      appointments.forEach(apt => {
        const status = apt.status || 'PENDING';
        statusCounts[status] = (statusCounts[status] || 0) + 1;
      });
      setStatusData(Object.entries(statusCounts).map(([name, value]) => ({ name, value })));

    } catch (error) {
      console.error('Error fetching dashboard data:', error);
    } finally {
      setLoading(false);
    }
  };

  const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

  const statCards = [
    { title: "Total Doctors", value: stats.doctors, icon: <FaUserMd />, color: "bg-blue-500", bgGradient: "from-blue-500 to-blue-600" },
    { title: "Total Patients", value: stats.patients, icon: <FaUsers />, color: "bg-green-500", bgGradient: "from-green-500 to-green-600" },
    { title: "Appointments", value: stats.appointments, icon: <FaCalendarCheck />, color: "bg-yellow-500", bgGradient: "from-yellow-500 to-yellow-600" },
    { title: "Departments", value: stats.departments, icon: <FaBuilding />, color: "bg-purple-500", bgGradient: "from-purple-500 to-purple-600" },
  ];

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6 w-full">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold text-gray-800 mb-1">Hospital Overview</h1>
          <p className="text-gray-500">Welcome back! Here's what's happening today.</p>
        </div>
        <button
          onClick={fetchDashboardData}
          className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-all shadow-md hover:shadow-lg font-medium cursor-pointer"
        >
          Refresh
        </button>
      </div>
      
      {/* Stat Cards Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {statCards.map((stat, index) => (
          <div key={index} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 border-l-4 border-indigo-500 cursor-pointer hover:scale-105">
            <div className="flex items-center justify-between">
              <div className="flex-1">
                <p className="text-gray-500 text-sm font-medium mb-1">{stat.title}</p>
                <h3 className="text-3xl font-bold text-gray-800">{stat.value}</h3>
              </div>
              <div className={`p-4 rounded-full text-white bg-gradient-to-br ${stat.bgGradient} shadow-lg text-2xl`}>
                {stat.icon}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Appointment Analytics Chart */}
        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
          <h2 className="text-xl font-bold mb-4 text-gray-700">Appointment Analytics</h2>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height={320}>
              <BarChart data={appointmentData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#e5e7eb" />
                <XAxis dataKey="name" stroke="#6b7280" />
                <YAxis stroke="#6b7280" />
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                  }} 
                />
                <Legend />
                <Bar dataKey="patients" fill="#6366f1" name="New Patients" radius={[8, 8, 0, 0]} />
                <Bar dataKey="appointments" fill="#10b981" name="Appointments" radius={[8, 8, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Status Distribution Pie Chart */}
        <div className="bg-white p-6 rounded-xl shadow-lg border border-gray-100">
          <h2 className="text-xl font-bold mb-4 text-gray-700">Appointment Status</h2>
          <div className="h-80 w-full">
            <ResponsiveContainer width="100%" height={320}>
              <PieChart>
                <Pie
                  data={statusData}
                  cx="50%"
                  cy="50%"
                  labelLine={false}
                  label={({ name, percent }) => `${name}: ${(percent * 100).toFixed(0)}%`}
                  outerRadius={100}
                  fill="#8884d8"
                  dataKey="value"
                >
                  {statusData.map((entry, index) => (
                    <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                  ))}
                </Pie>
                <Tooltip 
                  contentStyle={{ 
                    backgroundColor: '#fff', 
                    border: '1px solid #e5e7eb',
                    borderRadius: '8px',
                    boxShadow: '0 4px 6px rgba(0,0,0,0.1)'
                  }} 
                />
              </PieChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;