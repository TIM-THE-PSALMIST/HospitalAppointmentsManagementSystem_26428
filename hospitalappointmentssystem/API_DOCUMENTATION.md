# Hospital Appointment System - API Documentation

## Overview
This is a Spring Boot REST API for managing hospital appointments, doctors, patients, and departments.

## Base URL
```
http://localhost:8080/api
```

## Database Configuration
- **Database**: PostgreSQL
- **Database Name**: hospital_appointments
- **Default Username**: postgres
- **Default Password**: postgres
- **Default URL**: localhost:5432

## API Endpoints

### Department Endpoints

#### Get All Departments
```
GET /api/departments
```
**Response**: List of all departments

#### Get Department by ID
```
GET /api/departments/{id}
```

#### Create Department
```
POST /api/departments
Content-Type: application/json

{
  "name": "Cardiology",
  "description": "Heart and cardiovascular diseases"
}
```

#### Update Department
```
PUT /api/departments/{id}
Content-Type: application/json

{
  "name": "Cardiology",
  "description": "Heart and cardiovascular diseases"
}
```

#### Delete Department
```
DELETE /api/departments/{id}
```

---

### Doctor Endpoints

#### Get All Doctors
```
GET /api/doctors
```

#### Get Doctor by ID
```
GET /api/doctors/{id}
```

#### Create Doctor
```
POST /api/doctors
Content-Type: application/json

{
  "firstName": "John",
  "lastName": "Doe",
  "email": "john.doe@hospital.com",
  "phoneNumber": "1234567890",
  "specialization": "Cardiologist",
  "qualification": "MD, PhD",
  "experience": 10,
  "availability": "Monday-Friday, 9AM-5PM",
  "department": {
    "id": 1
  }
}
```

#### Update Doctor
```
PUT /api/doctors/{id}
```

#### Delete Doctor
```
DELETE /api/doctors/{id}
```

#### Get Doctors by Department
```
GET /api/doctors/department/{departmentId}
```

#### Get Doctors by Specialization
```
GET /api/doctors/specialization/{specialization}
```

#### Search Doctors
```
GET /api/doctors/search?query=John
```

---

### Patient Endpoints

#### Get All Patients
```
GET /api/patients
```

#### Get Patient by ID
```
GET /api/patients/{id}
```

#### Create Patient
```
POST /api/patients
Content-Type: application/json

{
  "firstName": "Jane",
  "lastName": "Smith",
  "email": "jane.smith@email.com",
  "phoneNumber": "0987654321",
  "dateOfBirth": "1990-01-15",
  "gender": "Female",
  "address": "123 Main St",
  "patientId": "PAT001",
  "bloodGroup": "O+"
}
```

#### Update Patient
```
PUT /api/patients/{id}
```

#### Delete Patient
```
DELETE /api/patients/{id}
```

#### Search Patients
```
GET /api/patients/search?query=Jane
```

---

### Appointment Endpoints

#### Get All Appointments
```
GET /api/appointments
```

#### Get Appointment by ID
```
GET /api/appointments/{id}
```

#### Create Appointment
```
POST /api/appointments
Content-Type: application/json

{
  "patient": {
    "id": 1
  },
  "doctor": {
    "id": 1
  },
  "appointmentDateTime": "2024-12-20T10:00:00",
  "reason": "Routine checkup",
  "status": "PENDING"
}
```

#### Update Appointment
```
PUT /api/appointments/{id}
```

#### Delete Appointment
```
DELETE /api/appointments/{id}
```

#### Get Appointments by Patient
```
GET /api/appointments/patient/{patientId}
```

#### Get Appointments by Doctor
```
GET /api/appointments/doctor/{doctorId}
```

#### Get Appointments by Status
```
GET /api/appointments/status/{status}
```
**Status values**: PENDING, CONFIRMED, CANCELLED, COMPLETED

#### Get Appointments by Doctor and Status
```
GET /api/appointments/doctor/{doctorId}/status/{status}
```

#### Get Appointments by Patient and Status
```
GET /api/appointments/patient/{patientId}/status/{status}
```

---

## Data Models

### Department
- `id` (Long): Primary key
- `name` (String): Department name (unique, required)
- `description` (String): Department description
- `doctors` (List<Doctor>): Associated doctors

### Doctor
- `id` (Long): Primary key
- `firstName` (String): First name (required)
- `lastName` (String): Last name (required)
- `email` (String): Email (unique, required, validated)
- `phoneNumber` (String): Phone number (10 digits, validated)
- `specialization` (String): Medical specialization
- `qualification` (String): Educational qualifications
- `experience` (Integer): Years of experience
- `department` (Department): Associated department (required)
- `availability` (String): Working hours/availability
- `appointments` (List<Appointment>): Associated appointments

### Patient
- `id` (Long): Primary key
- `firstName` (String): First name (required)
- `lastName` (String): Last name (required)
- `email` (String): Email (unique, validated)
- `phoneNumber` (String): Phone number (10 digits, validated, required)
- `dateOfBirth` (LocalDate): Date of birth
- `gender` (String): Gender
- `address` (String): Address
- `patientId` (String): Medical record ID (unique)
- `bloodGroup` (String): Blood group
- `medicalHistory` (String): Medical history
- `appointments` (List<Appointment>): Associated appointments

### Appointment
- `id` (Long): Primary key
- `patient` (Patient): Associated patient (required)
- `doctor` (Doctor): Associated doctor (required)
- `appointmentDateTime` (LocalDateTime): Appointment date and time (required)
- `reason` (String): Reason for appointment
- `status` (AppointmentStatus): Appointment status (default: PENDING)
- `notes` (String): Additional notes
- `diagnosis` (String): Diagnosis after consultation
- `prescription` (String): Prescription after consultation
- `createdAt` (LocalDateTime): Creation timestamp
- `updatedAt` (LocalDateTime): Last update timestamp

### AppointmentStatus (Enum)
- `PENDING`
- `CONFIRMED`
- `CANCELLED`
- `COMPLETED`

---

## Setup Instructions

1. **Install PostgreSQL** on your system

2. **Create the database**:
   ```sql
   CREATE DATABASE hospital_appointments;
   ```

3. **Update database credentials** in `application.properties` if needed:
   ```properties
   spring.datasource.url=jdbc:postgresql://localhost:5432/hospital_appointments
   spring.datasource.username=your_username
   spring.datasource.password=your_password
   ```

4. **Build and run the application**:
   ```bash
   mvn clean install
   mvn spring-boot:run
   ```

5. **Access the API**:
   - Base URL: `http://localhost:8080/api`
   - The application will automatically create tables based on JPA entities

---

## Features

- ✅ RESTful API with proper HTTP methods
- ✅ JPA/Hibernate ORM for database operations
- ✅ Input validation
- ✅ Error handling
- ✅ CORS enabled for cross-origin requests
- ✅ Transaction management
- ✅ Relationship management between entities
- ✅ Search functionality
- ✅ Timestamp tracking

---

## Testing with cURL

### Create a Department
```bash
curl -X POST http://localhost:8080/api/departments \
  -H "Content-Type: application/json" \
  -d '{
    "name": "Cardiology",
    "description": "Heart and cardiovascular diseases"
  }'
```

### Create a Doctor
```bash
curl -X POST http://localhost:8080/api/doctors \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "John",
    "lastName": "Doe",
    "email": "john.doe@hospital.com",
    "phoneNumber": "1234567890",
    "specialization": "Cardiologist",
    "qualification": "MD, PhD",
    "experience": 10,
    "availability": "Monday-Friday, 9AM-5PM",
    "department": {"id": 1}
  }'
```

### Create a Patient
```bash
curl -X POST http://localhost:8080/api/patients \
  -H "Content-Type: application/json" \
  -d '{
    "firstName": "Jane",
    "lastName": "Smith",
    "email": "jane.smith@email.com",
    "phoneNumber": "0987654321",
    "dateOfBirth": "1990-01-15",
    "gender": "Female",
    "address": "123 Main St",
    "patientId": "PAT001",
    "bloodGroup": "O+"
  }'
```

### Create an Appointment
```bash
curl -X POST http://localhost:8080/api/appointments \
  -H "Content-Type: application/json" \
  -d '{
    "patient": {"id": 1},
    "doctor": {"id": 1},
    "appointmentDateTime": "2024-12-20T10:00:00",
    "reason": "Routine checkup",
    "status": "PENDING"
  }'
```



