import React, { useState, useEffect } from "react";
import { FaSearch, FaEdit, FaTrash, FaChevronLeft, FaChevronRight, FaPlus, FaUserMd, FaEnvelope, FaPhone, FaGraduationCap, FaBriefcase } from "react-icons/fa";
import { getDoctors, getDepartments, createDoctor, updateDoctor, deleteDoctor, extractData } from "../services/hospitalApi";

const Doctors = () => {
  const [doctors, setDoctors] = useState([]);
  const [departments, setDepartments] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [currentPage, setCurrentPage] = useState(1);
  const [showModal, setShowModal] = useState(false);
  const [editingDoctor, setEditingDoctor] = useState(null);
  const [loading, setLoading] = useState(true);
  const itemsPerPage = 6;

  const [formData, setFormData] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phoneNumber: "",
    specialization: "",
    qualification: "",
    experience: "",
    availability: "",
    sessionDuration: 30, // Default 30 minutes
    availabilitySchedule: [], // Array of {day, startTime, endTime}
    department: { id: "" }
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [doctorsRes, departmentsRes] = await Promise.all([
        getDoctors(),
        getDepartments()
      ]);
      // Use helper function to extract data from paginated response
      const doctorsData = extractData(doctorsRes);
      const departmentsData = extractData(departmentsRes);
      setDoctors(doctorsData);
      setDepartments(departmentsData);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleOpenModal = (doctor = null) => {
    if (doctor) {
      // Parse availability if it's JSON, otherwise use empty array
      let availabilitySchedule = [];
      let sessionDuration = 30;
      try {
        if (doctor.availability) {
          const parsed = JSON.parse(doctor.availability);
          if (Array.isArray(parsed)) {
            availabilitySchedule = parsed;
          } else if (parsed.schedule) {
            availabilitySchedule = parsed.schedule;
            sessionDuration = parsed.sessionDuration || 30;
          }
        }
      } catch (e) {
        // If not JSON, keep as text in availability field
      }
      
      setEditingDoctor(doctor);
      setFormData({
        firstName: doctor.firstName || "",
        lastName: doctor.lastName || "",
        email: doctor.email || "",
        phoneNumber: doctor.phoneNumber || "",
        specialization: doctor.specialization || "",
        qualification: doctor.qualification || "",
        experience: doctor.experience || "",
        availability: doctor.availability || "",
        sessionDuration: sessionDuration,
        availabilitySchedule: availabilitySchedule,
        department: { id: doctor.department?.id || "" }
      });
    } else {
      setEditingDoctor(null);
      setFormData({
        firstName: "",
        lastName: "",
        email: "",
        phoneNumber: "",
        specialization: "",
        qualification: "",
        experience: "",
        availability: "",
        sessionDuration: 30,
        availabilitySchedule: [],
        department: { id: "" }
      });
    }
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingDoctor(null);
    setFormData({
      firstName: "",
      lastName: "",
      email: "",
      phoneNumber: "",
      specialization: "",
      qualification: "",
      experience: "",
      availability: "",
      sessionDuration: 30,
      availabilitySchedule: [],
      department: { id: "" }
    });
  };

  const addAvailabilitySlot = () => {
    setFormData({
      ...formData,
      availabilitySchedule: [
        ...formData.availabilitySchedule,
        { day: "Monday", startTime: "09:00", endTime: "17:00" }
      ]
    });
  };

  const removeAvailabilitySlot = (index) => {
    setFormData({
      ...formData,
      availabilitySchedule: formData.availabilitySchedule.filter((_, i) => i !== index)
    });
  };

  const updateAvailabilitySlot = (index, field, value) => {
    const updated = [...formData.availabilitySchedule];
    updated[index] = { ...updated[index], [field]: value };
    setFormData({ ...formData, availabilitySchedule: updated });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Client-side duplicate email check (when creating new doctor)
    if (!editingDoctor && doctors.some(d => d.email?.toLowerCase() === formData.email?.toLowerCase())) {
      alert('A doctor with this email already exists.');
      return;
    }

    try {
      // Prepare data for submission
      const submitData = {
        firstName: formData.firstName,
        lastName: formData.lastName,
        email: formData.email,
        phoneNumber: formData.phoneNumber,
        specialization: formData.specialization,
        qualification: formData.qualification,
        experience: formData.experience ? parseInt(formData.experience) : null,
        department: formData.department,
        // Store availability as JSON string with schedule and session duration
        availability: formData.availabilitySchedule.length > 0
          ? JSON.stringify({
              schedule: formData.availabilitySchedule,
              sessionDuration: formData.sessionDuration
            })
          : formData.availability || ""
      };

      console.log("Submitting doctor data:", submitData);

      if (editingDoctor) {
        await updateDoctor(editingDoctor.id, submitData);
      } else {
        await createDoctor(submitData);
      }
      await fetchData();
      handleCloseModal();
    } catch (error) {
      console.error("Error saving doctor:", error);
      const errData = error.response?.data;
      const errorMessage = typeof errData === 'string' ? errData : errData?.message || error.message || "Unknown error";
      alert(`Error saving doctor: ${errorMessage}\n\nCheck console for details.`);
    }
  }; 

  const handleDelete = async (id) => {
    if (window.confirm("Are you sure you want to delete this doctor?")) {
      try {
        await deleteDoctor(id);
        await fetchData();
      } catch (error) {
        console.error("Error deleting doctor:", error);
        alert("Error deleting doctor. Please try again.");
      }
    }
  };

  const filteredDoctors = doctors.filter((doctor) =>
    `${doctor.firstName} ${doctor.lastName}`.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doctor.specialization?.toLowerCase().includes(searchTerm.toLowerCase()) ||
    doctor.email?.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const totalPages = Math.ceil(filteredDoctors.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const currentData = filteredDoctors.slice(startIndex, startIndex + itemsPerPage);

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h1 className="text-3xl font-bold text-gray-800">Doctor Management</h1>
        <button
          onClick={() => handleOpenModal()}
          className="flex items-center space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition shadow-lg"
        >
          <FaPlus /> <span>Add Doctor</span>
        </button>
      </div>

      {/* Search Bar */}
      <div className="bg-white p-4 rounded-lg shadow-md">
        <div className="relative">
          <FaSearch className="absolute left-3 top-3 text-gray-400" />
          <input
            type="text"
            placeholder="Search doctors by name, specialization, or email..."
            className="pl-10 pr-4 py-2 w-full border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setCurrentPage(1);
            }}
          />
        </div>
      </div>

      {/* Doctors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {currentData.map((doctor) => (
          <div key={doctor.id} className="bg-white p-6 rounded-xl shadow-lg hover:shadow-xl transition-shadow border-t-4 border-blue-500">
            <div className="flex items-start justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center">
                  <FaUserMd className="text-blue-600 text-xl" />
                </div>
                <div>
                  <h3 className="font-bold text-lg text-gray-800">
                    Dr. {doctor.firstName} {doctor.lastName}
                  </h3>
                  <p className="text-sm text-blue-600 font-medium">{doctor.specialization}</p>
                </div>
              </div>
            </div>

            <div className="space-y-2 mb-4">
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <FaEnvelope className="text-gray-400" />
                <span>{doctor.email}</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-gray-600">
                <FaPhone className="text-gray-400" />
                <span>{doctor.phoneNumber}</span>
              </div>
              {doctor.qualification && (
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <FaGraduationCap className="text-gray-400" />
                  <span>{doctor.qualification}</span>
                </div>
              )}
              {doctor.experience && (
                <div className="flex items-center space-x-2 text-sm text-gray-600">
                  <FaBriefcase className="text-gray-400" />
                  <span>{doctor.experience} years experience</span>
                </div>
              )}
              {doctor.department && (
                <div className="mt-2">
                  <span className="px-2 py-1 bg-purple-100 text-purple-700 rounded text-xs font-semibold">
                    {doctor.department.name}
                  </span>
                </div>
              )}
            </div>

            {doctor.availability && (
              <p className="text-xs text-gray-500 mb-4">{doctor.availability}</p>
            )}

            <div className="flex space-x-2 mt-4">
              <button
                onClick={() => handleOpenModal(doctor)}
                className="flex-1 px-3 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition text-sm"
              >
                <FaEdit className="inline mr-1" /> Edit
              </button>
              <button
                onClick={() => handleDelete(doctor.id)}
                className="flex-1 px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition text-sm"
              >
                <FaTrash className="inline mr-1" /> Delete
              </button>
            </div>
          </div>
        ))}
      </div>

      {currentData.length === 0 && (
        <div className="text-center py-12 bg-white rounded-lg shadow-md">
          <FaUserMd className="text-6xl text-gray-300 mx-auto mb-4" />
          <p className="text-gray-500 text-lg">No doctors found</p>
        </div>
      )}

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="flex justify-between items-center bg-white p-4 rounded-lg shadow-md">
          <span className="text-gray-600 text-sm">
            Showing {startIndex + 1} to {Math.min(startIndex + itemsPerPage, filteredDoctors.length)} of {filteredDoctors.length} entries
          </span>
          <div className="flex space-x-2">
            <button
              onClick={() => setCurrentPage((prev) => Math.max(prev - 1, 1))}
              disabled={currentPage === 1}
              className={`px-3 py-1 rounded-md ${currentPage === 1 ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-blue-500 text-white hover:bg-blue-600'}`}
            >
              <FaChevronLeft />
            </button>
            <span className="px-3 py-1 border rounded-md">{currentPage} / {totalPages}</span>
            <button
              onClick={() => setCurrentPage((prev) => Math.min(prev + 1, totalPages))}
              disabled={currentPage === totalPages}
              className={`px-3 py-1 rounded-md ${currentPage === totalPages ? 'bg-gray-200 text-gray-400 cursor-not-allowed' : 'bg-blue-500 text-white hover:bg-blue-600'}`}
            >
              <FaChevronRight />
            </button>
          </div>
        </div>
      )}

      {/* Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-xl shadow-2xl p-6 w-full max-w-2xl mx-4 max-h-[90vh] overflow-y-auto">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">
              {editingDoctor ? "Edit Doctor" : "Add New Doctor"}
            </h2>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">First Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={formData.firstName}
                    onChange={(e) => setFormData({ ...formData, firstName: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Last Name</label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={formData.lastName}
                    onChange={(e) => setFormData({ ...formData, lastName: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Email</label>
                  <input
                    type="email"
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    required
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Phone Number</label>
                  <input
                    type="tel"
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={formData.phoneNumber}
                    onChange={(e) => setFormData({ ...formData, phoneNumber: e.target.value })}
                    required
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Specialization</label>
                <input
                  type="text"
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={formData.specialization}
                  onChange={(e) => setFormData({ ...formData, specialization: e.target.value })}
                  placeholder="e.g., Cardiologist"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Qualification</label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={formData.qualification}
                    onChange={(e) => setFormData({ ...formData, qualification: e.target.value })}
                    placeholder="e.g., MD, PhD"
                  />
                </div>
                <div>
                  <label className="block text-gray-700 font-semibold mb-2">Experience (years)</label>
                  <input
                    type="number"
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={formData.experience}
                    onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                    min="0"
                  />
                </div>
              </div>

              <div>
                <label className="block text-gray-700 font-semibold mb-2">Department</label>
                <select
                  className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={formData.department.id}
                  onChange={(e) => setFormData({ ...formData, department: { id: e.target.value } })}
                  required
                >
                  <option value="">Select Department</option>
                  {departments.map((dept) => (
                    <option key={dept.id} value={dept.id}>
                      {dept.name}
                    </option>
                  ))}
                </select>
              </div>

              {/* Availability Schedule */}
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Availability Schedule</label>
                <div className="mb-3">
                  <label className="block text-gray-600 text-sm mb-2">Session Duration (minutes)</label>
                  <input
                    type="number"
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={formData.sessionDuration}
                    onChange={(e) => setFormData({ ...formData, sessionDuration: parseInt(e.target.value) || 30 })}
                    min="15"
                    max="120"
                    step="15"
                    placeholder="30"
                  />
                  <p className="text-xs text-gray-500 mt-1">How long each appointment session lasts (e.g., 30 minutes)</p>
                </div>

                {/* Availability Slots */}
                <div className="space-y-3 mb-3">
                  {formData.availabilitySchedule.map((slot, index) => (
                    <div key={index} className="p-3 border rounded-lg bg-gray-50">
                      <div className="grid grid-cols-1 md:grid-cols-4 gap-2">
                        <select
                          className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          value={slot.day}
                          onChange={(e) => updateAvailabilitySlot(index, "day", e.target.value)}
                        >
                          <option value="Monday">Monday</option>
                          <option value="Tuesday">Tuesday</option>
                          <option value="Wednesday">Wednesday</option>
                          <option value="Thursday">Thursday</option>
                          <option value="Friday">Friday</option>
                          <option value="Saturday">Saturday</option>
                          <option value="Sunday">Sunday</option>
                        </select>
                        <input
                          type="time"
                          className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          value={slot.startTime}
                          onChange={(e) => updateAvailabilitySlot(index, "startTime", e.target.value)}
                        />
                        <input
                          type="time"
                          className="px-3 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                          value={slot.endTime}
                          onChange={(e) => updateAvailabilitySlot(index, "endTime", e.target.value)}
                        />
                        <button
                          type="button"
                          onClick={() => removeAvailabilitySlot(index)}
                          className="px-3 py-2 bg-red-500 text-white rounded-lg hover:bg-red-600 transition text-sm"
                        >
                          Remove
                        </button>
                      </div>
                    </div>
                  ))}
                </div>

                <button
                  type="button"
                  onClick={addAvailabilitySlot}
                  className="w-full px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 transition text-sm"
                >
                  + Add Day/Time Slot
                </button>

                {/* Fallback text input for backward compatibility */}
                <div className="mt-3">
                  <label className="block text-gray-600 text-sm mb-2">Or enter availability as text (optional)</label>
                  <input
                    type="text"
                    className="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                    value={formData.availabilitySchedule.length === 0 ? formData.availability : ""}
                    onChange={(e) => setFormData({ ...formData, availability: e.target.value })}
                    placeholder="e.g., Monday-Friday, 9AM-5PM (if not using schedule above)"
                    disabled={formData.availabilitySchedule.length > 0}
                  />
                </div>
              </div>

              <div className="flex space-x-3 pt-4">
                <button
                  type="submit"
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition"
                >
                  {editingDoctor ? "Update" : "Create"}
                </button>
                <button
                  type="button"
                  onClick={handleCloseModal}
                  className="flex-1 px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400 transition"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default Doctors;