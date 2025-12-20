export const mockPatients = [
    { id: 1, name: "John Doe", type: "Patient", detail: "Flu" },
    { id: 2, name: "Jane Smith", type: "Patient", detail: "Fracture" },
    { id: 3, name: "Sam Wilson", type: "Patient", detail: "Diabetes" },
    { id: 4, name: "Lisa Ray", type: "Patient", detail: "Malaria" },
];

export const mockDoctors = [
    { id: 101, name: "Dr. House", type: "Doctor", detail: "Cardiology" },
    { id: 102, name: "Dr. Strange", type: "Doctor", detail: "Neurology" },
    { id: 103, name: "Dr. Grey", type: "Doctor", detail: "Surgery" },
];

export const mockAppointments = [
    { id: 201, name: "Appt #201", type: "Appointment", detail: "Checkup - 10:00 AM" },
    { id: 202, name: "Appt #202", type: "Appointment", detail: "Surgery - 2:00 PM" },
];

// THIS IS THE LINE YOU WERE MISSING
export const globalData = [...mockPatients, ...mockDoctors, ...mockAppointments];