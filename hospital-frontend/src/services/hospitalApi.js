import axios from "axios";

// 1. Point to your Spring Boot Backend
const API_URL = "http://localhost:8080/api"; 

const api = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 10000, // 10 second timeout
});

// 2. Automatically add the Token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem("token"); 
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// 3. Response interceptor for error handling and logging
api.interceptors.response.use(
  (response) => {
    // Always log successful responses for debugging
    console.log(`✅ API Success [${response.config.method?.toUpperCase()}] ${response.config.url}`, {
      status: response.status,
      data: response.data,
      hasContent: !!response.data?.content,
      contentLength: response.data?.content?.length || 0
    });
    return response;
  },
  (error) => {
    // Always log errors for debugging
    console.error('❌ API Error:', {
      url: error.config?.url,
      method: error.config?.method,
      code: error.code,
      message: error.message,
      status: error.response?.status,
      statusText: error.response?.statusText,
      data: error.response?.data,
      request: error.request
    });
    
    if (error.code === 'ERR_NETWORK' || error.message?.includes('Network Error') || error.message?.includes('Failed to fetch')) {
      console.error('❌ Network Error: Backend server may not be running on', API_URL);
      console.error('Check:', {
        '1. Is Spring Boot running?': 'Run: mvn spring-boot:run',
        '2. Is it on port 8080?': 'Check: http://localhost:8080/api/departments',
        '3. CORS configured?': 'Check SecurityConfig.java'
      });
    } else if (error.response) {
      // Server responded with error status
      console.error(`❌ API Error [${error.response.status}] ${error.config?.url}`, error.response.data);
    } else if (error.request) {
      // Request made but no response
      console.error('❌ No response received from server', error.request);
    }
    return Promise.reject(error);
  }
);

// Helper function to extract data from paginated responses
export const extractData = (response) => {
  if (!response || !response.data) return [];
  // Handle Spring Boot paginated response: {content: [...], pageable: {...}}
  if (response.data.content && Array.isArray(response.data.content)) {
    return response.data.content;
  }
  // Handle direct array response
  if (Array.isArray(response.data)) {
    return response.data;
  }
  return [];
};

// --- AUTHENTICATION ---
export const login = (email, password) => api.post("/auth/login", { email, password });
export const register = (userData) => api.post("/auth/register", userData);

// --- DEPARTMENTS ---
export const getDepartments = () => api.get("/departments");
export const getDepartmentById = (id) => api.get(`/departments/${id}`);
export const createDepartment = (data) => api.post("/departments", data);
export const updateDepartment = (id, data) => api.put(`/departments/${id}`, data);
export const deleteDepartment = (id) => api.delete(`/departments/${id}`);

// --- DOCTORS ---
export const getDoctors = () => api.get("/doctors");
export const getDoctorById = (id) => api.get(`/doctors/${id}`);
export const createDoctor = (data) => api.post("/doctors", data);
export const updateDoctor = (id, data) => api.put(`/doctors/${id}`, data);
export const deleteDoctor = (id) => api.delete(`/doctors/${id}`);
export const getDoctorsByDepartment = (departmentId) => api.get(`/doctors/department/${departmentId}`);
export const getDoctorsBySpecialization = (specialization) => api.get(`/doctors/specialization/${specialization}`);
export const searchDoctors = (query) => api.get(`/doctors/search?query=${query}`);

// --- PATIENTS ---
export const getPatients = () => api.get("/patients");
export const getPatientById = (id) => api.get(`/patients/${id}`);
export const createPatient = (data) => api.post("/patients", data);
export const updatePatient = (id, data) => api.put(`/patients/${id}`, data);
export const deletePatient = (id) => api.delete(`/patients/${id}`);
export const searchPatients = (query) => api.get(`/patients/search?query=${query}`);

// --- APPOINTMENTS ---
export const getAppointments = () => api.get("/appointments");
export const getAppointmentById = (id) => api.get(`/appointments/${id}`);
export const createAppointment = (data) => api.post("/appointments", data);
export const updateAppointment = (id, data) => api.put(`/appointments/${id}`, data);
export const deleteAppointment = (id) => api.delete(`/appointments/${id}`);
export const getAppointmentsByPatient = (patientId) => api.get(`/appointments/patient/${patientId}`);
export const getAppointmentsByDoctor = (doctorId) => api.get(`/appointments/doctor/${doctorId}`);
export const getAppointmentsByStatus = (status) => api.get(`/appointments/status/${status}`);
export const getAppointmentsByDoctorAndStatus = (doctorId, status) => api.get(`/appointments/doctor/${doctorId}/status/${status}`);
export const getAppointmentsByPatientAndStatus = (patientId, status) => api.get(`/appointments/patient/${patientId}/status/${status}`);

// --- LOCATIONS (if needed) ---
export const getProvinces = () => api.get("/locations/level/1"); 
export const getLocationChildren = (parentId) => api.get(`/locations/parent/${parentId}`);

export default api;