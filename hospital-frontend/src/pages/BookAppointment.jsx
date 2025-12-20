import React, { useState, useEffect } from "react";
import { FaCalendarCheck, FaUserMd, FaClock, FaCheckCircle } from "react-icons/fa";
import { getDoctors, getPatients, getAppointments, createAppointment, extractData } from "../services/hospitalApi";

const BookAppointment = () => {
  const [doctors, setDoctors] = useState([]);
  const [patients, setPatients] = useState([]);
  const [existingAppointments, setExistingAppointments] = useState([]);
  const [availableSlots, setAvailableSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [success, setSuccess] = useState(false);
  
  const [formData, setFormData] = useState({
    patient: { id: "" },
    doctor: { id: "" },
    appointmentDateTime: "",
    reason: "General Consultation",
    status: "PENDING"
  });

  const services = [
    "General Consultation",
    "Flu/Cold",
    "Dental Checkup",
    "Malaria Check",
    "Skin Issue",
    "Cardiac Checkup",
    "Eye Examination"
  ];

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      setLoading(true);
      const [doctorsRes, patientsRes, appointmentsRes] = await Promise.all([
        getDoctors(),
        getPatients(),
        getAppointments()
      ]);
      const doctorsData = extractData(doctorsRes);
      const patientsData = extractData(patientsRes);
      const appointmentsData = extractData(appointmentsRes);
      setDoctors(doctorsData);
      setPatients(patientsData);
      setExistingAppointments(appointmentsData);
    } catch (error) {
      console.error("Error fetching data:", error);
    } finally {
      setLoading(false);
    }
  };

  // Generate available time slots based on doctor's availability schedule
  const generateTimeSlots = (selectedDate, selectedDoctorId) => {
    if (!selectedDate || !selectedDoctorId) {
      setAvailableSlots([]);
      return;
    }

    const selectedDateObj = new Date(selectedDate);
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    if (selectedDateObj < today) {
      setAvailableSlots([]);
      return;
    }

    // Get the selected doctor
    const doctor = doctors.find(d => d.id === parseInt(selectedDoctorId));
    if (!doctor) {
      setAvailableSlots([]);
      return;
    }

    // Get day name (Monday, Tuesday, etc.)
    const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
    const selectedDayName = dayNames[selectedDateObj.getDay()];

    // Parse doctor's availability
    let availabilitySchedule = [];
    let sessionDuration = 30; // Default 30 minutes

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
      // If not JSON, doctor might have old text format - show no slots
      console.warn("Doctor availability is not in JSON format:", doctor.availability);
      setAvailableSlots([]);
      return;
    }

    // Find availability for the selected day
    const dayAvailability = availabilitySchedule.find(slot => slot.day === selectedDayName);
    if (!dayAvailability) {
      setAvailableSlots([]);
      return;
    }

    // Parse start and end times
    const [startHour, startMinute] = dayAvailability.startTime.split(':').map(Number);
    const [endHour, endMinute] = dayAvailability.endTime.split(':').map(Number);
    const startMinutes = startHour * 60 + startMinute;
    const endMinutes = endHour * 60 + endMinute;

    // Get existing appointments for this doctor on this date
    const existingOnDate = existingAppointments.filter(apt => {
      if (!apt.doctor || apt.doctor.id !== parseInt(selectedDoctorId)) return false;
      if (apt.status === 'CANCELLED') return false; // Don't count cancelled appointments
      const aptDate = new Date(apt.appointmentDateTime);
      return aptDate.toDateString() === selectedDateObj.toDateString();
    });

    // Create a set of booked time ranges (start time to start time + session duration)
    const bookedRanges = existingOnDate.map(apt => {
      const aptDate = new Date(apt.appointmentDateTime);
      const aptStartMinutes = aptDate.getHours() * 60 + aptDate.getMinutes();
      return {
        start: aptStartMinutes,
        end: aptStartMinutes + sessionDuration
      };
    });

    // Generate available slots
    const slots = [];
    let currentTime = startMinutes;

    while (currentTime + sessionDuration <= endMinutes) {
      // Check if this time slot overlaps with any booked appointment
      const isBooked = bookedRanges.some(booked => {
        return (currentTime >= booked.start && currentTime < booked.end) ||
               (currentTime + sessionDuration > booked.start && currentTime + sessionDuration <= booked.end) ||
               (currentTime <= booked.start && currentTime + sessionDuration >= booked.end);
      });

      if (!isBooked) {
        const hours = Math.floor(currentTime / 60);
        const minutes = currentTime % 60;
        const timeString = `${hours.toString().padStart(2, '0')}:${minutes.toString().padStart(2, '0')}`;
        const endTime = currentTime + sessionDuration;
        const endHours = Math.floor(endTime / 60);
        const endMins = endTime % 60;
        const endTimeString = `${endHours.toString().padStart(2, '0')}:${endMins.toString().padStart(2, '0')}`;

        slots.push({
          time: timeString,
          endTime: endTimeString,
          value: currentTime,
          display: `${timeString} - ${endTimeString}`,
          duration: sessionDuration
        });
      }

      currentTime += sessionDuration;
    }

    setAvailableSlots(slots);
  };

  useEffect(() => {
    if (formData.appointmentDateTime && formData.doctor.id) {
      const dateTime = formData.appointmentDateTime.split('T')[0];
      generateTimeSlots(dateTime, formData.doctor.id);
    } else {
      setAvailableSlots([]);
    }
  }, [formData.appointmentDateTime, formData.doctor.id, existingAppointments]);

  const handleDateTimeChange = (e) => {
    const value = e.target.value;
    setFormData({ ...formData, appointmentDateTime: value });
  };

  const handleSlotSelect = (slot) => {
    const [datePart] = formData.appointmentDateTime.split('T');
    const [hours, minutes] = slot.time.split(':');
    const dateTime = `${datePart}T${hours}:${minutes}:00`;
    setFormData({ ...formData, appointmentDateTime: dateTime });
  };

  // Get selected doctor's availability info for display
  const getDoctorAvailabilityInfo = () => {
    if (!formData.doctor.id) return null;
    const doctor = doctors.find(d => d.id === parseInt(formData.doctor.id));
    if (!doctor || !doctor.availability) return null;

    try {
      const parsed = JSON.parse(doctor.availability);
      if (parsed.schedule) {
        return {
          schedule: parsed.schedule,
          sessionDuration: parsed.sessionDuration || 30
        };
      }
    } catch (e) {
      return null;
    }
    return null;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.patient.id || !formData.doctor.id || !formData.appointmentDateTime) {
      alert("Please fill in all required fields");
      return;
    }

    try {
      setSubmitting(true);
      await createAppointment(formData);
      setSuccess(true);
      
      // Reset form
      setTimeout(() => {
        setFormData({
          patient: { id: "" },
          doctor: { id: "" },
          appointmentDateTime: "",
          reason: "General Consultation",
          status: "PENDING"
        });
        setSuccess(false);
        fetchData(); // Refresh appointments
      }, 2000);
    } catch (error) {
      console.error("Error booking appointment:", error);
      alert("Error booking appointment. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white p-8 rounded-xl shadow-lg">
        <h1 className="text-4xl font-bold mb-2">Book an Appointment</h1>
        <p className="text-blue-100">Schedule your visit with our expert doctors</p>
      </div>

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          
          {/* LEFT COLUMN: The Form */}
          <div className="lg:col-span-2 space-y-6">
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center">
                <FaCalendarCheck className="mr-2 text-blue-500" />
                Appointment Details
              </h2>

              {/* Patient Selection */}
              <div className="mb-6">
                <label className="block text-gray-700 font-semibold mb-2">Select Patient</label>
                <select
                  className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={formData.patient.id}
                  onChange={(e) => setFormData({ ...formData, patient: { id: e.target.value } })}
                  required
                >
                  <option value="">-- Choose a Patient --</option>
                  {patients.map(patient => (
                    <option key={patient.id} value={patient.id}>
                      {patient.firstName} {patient.lastName} - {patient.email}
                    </option>
                  ))}
                </select>
              </div>

              {/* Doctor Selection */}
              <div className="mb-6">
                <label className="block text-gray-700 font-semibold mb-2 flex items-center">
                  <FaUserMd className="mr-2 text-blue-500" />
                  Select Doctor
                </label>
                <select
                  className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={formData.doctor.id}
                  onChange={(e) => setFormData({ ...formData, doctor: { id: e.target.value } })}
                  required
                >
                  <option value="">-- Choose a Doctor --</option>
                  {doctors.map(doctor => (
                    <option key={doctor.id} value={doctor.id}>
                      Dr. {doctor.firstName} {doctor.lastName} - {doctor.specialization}
                    </option>
                  ))}
                </select>
              </div>

              {/* Date Selection */}
              <div className="mb-6">
                <label className="block text-gray-700 font-semibold mb-2">Preferred Date & Time</label>
                <input
                  type="datetime-local"
                  className="w-full px-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  value={formData.appointmentDateTime}
                  onChange={handleDateTimeChange}
                  min={new Date().toISOString().slice(0, 16)}
                  required
                />
              </div>

              {/* Reason Selection */}
              <div>
                <label className="block text-gray-700 font-semibold mb-2">Reason for Visit</label>
                <div className="grid grid-cols-2 md:grid-cols-3 gap-3">
                  {services.map((service) => (
                    <div
                      key={service}
                      onClick={() => setFormData({ ...formData, reason: service })}
                      className={`p-3 rounded-lg border cursor-pointer text-center transition ${
                        formData.reason === service
                          ? 'bg-blue-100 border-blue-500 text-blue-700 font-semibold'
                          : 'hover:bg-gray-50 border-gray-200'
                      }`}
                    >
                      {service}
                    </div>
                  ))}
                </div>
                <input
                  type="text"
                  className="w-full mt-3 px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
                  placeholder="Or enter custom reason"
                  value={formData.reason}
                  onChange={(e) => setFormData({ ...formData, reason: e.target.value })}
                />
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN: Availability & Summary */}
          <div className="space-y-6">
            {/* Available Slots */}
            <div className="bg-white p-6 rounded-xl shadow-lg">
              <h3 className="font-bold text-lg text-gray-700 mb-4 flex items-center">
                <FaClock className="mr-2 text-green-500" />
                Available Slots
              </h3>
              
              {!formData.doctor.id || !formData.appointmentDateTime ? (
                <p className="text-gray-500 text-sm">Please select a doctor and date to see availability.</p>
              ) : (() => {
                const availabilityInfo = getDoctorAvailabilityInfo();
                const selectedDate = new Date(formData.appointmentDateTime);
                const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
                const selectedDay = dayNames[selectedDate.getDay()];
                const daySchedule = availabilityInfo?.schedule?.find(s => s.day === selectedDay);

                if (!daySchedule) {
                  return (
                    <div>
                      <p className="text-red-500 text-sm mb-2">Doctor is not available on {selectedDay}.</p>
                      {availabilityInfo && (
                        <div className="text-xs text-gray-500">
                          <p className="font-semibold mb-1">Available days:</p>
                          <ul className="list-disc list-inside">
                            {availabilityInfo.schedule.map((s, i) => (
                              <li key={i}>{s.day}: {s.startTime} - {s.endTime}</li>
                            ))}
                          </ul>
                        </div>
                      )}
                    </div>
                  );
                }

                return availableSlots.length === 0 ? (
                  <div>
                    <p className="text-red-500 text-sm mb-2">No available slots for {selectedDay} ({daySchedule.startTime} - {daySchedule.endTime}).</p>
                    <p className="text-xs text-gray-500">All time slots are booked. Please try another date or time.</p>
                  </div>
                ) : (
                  <div>
                    <p className="text-xs text-gray-500 mb-2 text-xs">
                      {selectedDay}: {daySchedule.startTime} - {daySchedule.endTime} ({availabilityInfo.sessionDuration} min sessions)
                    </p>
                    <div className="grid grid-cols-2 gap-2 max-h-64 overflow-y-auto">
                      {availableSlots.map((slot) => (
                        <button
                          key={slot.value}
                          type="button"
                          onClick={() => handleSlotSelect(slot)}
                          className={`py-2 px-3 rounded-md font-medium transition text-sm ${
                            formData.appointmentDateTime.includes(slot.time)
                              ? 'bg-green-500 text-white shadow-md'
                              : 'bg-gray-100 border border-gray-200 text-gray-700 hover:border-green-400 hover:bg-green-50'
                          }`}
                        >
                          {slot.display}
                        </button>
                      ))}
                    </div>
                  </div>
                );
              })()}
            </div>

            {/* Summary Card */}
            {formData.patient.id && formData.doctor.id && (
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-xl shadow-lg border border-blue-200">
                <h3 className="font-bold text-lg text-gray-800 mb-4">Appointment Summary</h3>
                <div className="space-y-2 text-sm">
                  {patients.find(p => p.id === parseInt(formData.patient.id)) && (
                    <p className="text-gray-700">
                      <span className="font-semibold">Patient:</span> {patients.find(p => p.id === parseInt(formData.patient.id)).firstName} {patients.find(p => p.id === parseInt(formData.patient.id)).lastName}
                    </p>
                  )}
                  {doctors.find(d => d.id === parseInt(formData.doctor.id)) && (
                    <p className="text-gray-700">
                      <span className="font-semibold">Doctor:</span> Dr. {doctors.find(d => d.id === parseInt(formData.doctor.id)).firstName} {doctors.find(d => d.id === parseInt(formData.doctor.id)).lastName}
                    </p>
                  )}
                  {formData.appointmentDateTime && (
                    <p className="text-gray-700">
                      <span className="font-semibold">Date:</span> {new Date(formData.appointmentDateTime).toLocaleDateString()}
                    </p>
                  )}
                  {formData.appointmentDateTime && (
                    <p className="text-gray-700">
                      <span className="font-semibold">Time:</span> {new Date(formData.appointmentDateTime).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  )}
                  <p className="text-gray-700">
                    <span className="font-semibold">Reason:</span> {formData.reason}
                  </p>
                </div>
              </div>
            )}

            {/* Submit Button */}
            <button
              type="submit"
              disabled={submitting || !formData.patient.id || !formData.doctor.id || !formData.appointmentDateTime}
              className={`w-full py-4 rounded-xl font-bold text-white transition shadow-lg flex items-center justify-center space-x-2 ${
                submitting || !formData.patient.id || !formData.doctor.id || !formData.appointmentDateTime
                  ? 'bg-gray-300 cursor-not-allowed'
                  : success
                  ? 'bg-green-600 hover:bg-green-700'
                  : 'bg-blue-600 hover:bg-blue-700'
              }`}
            >
              {submitting ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white"></div>
                  <span>Booking...</span>
                </>
              ) : success ? (
                <>
                  <FaCheckCircle />
                  <span>Booked Successfully!</span>
                </>
              ) : (
                <>
                  <FaCalendarCheck />
                  <span>Confirm Booking</span>
                </>
              )}
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};

export default BookAppointment;