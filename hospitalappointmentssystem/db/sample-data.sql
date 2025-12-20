-- Sample data script for Hospital Appointments DB
-- Run in pgAdmin Query Tool (connected to Hospital_Appointments_db) or via psql:
-- psql -U postgres -d "Hospital_Appointments_db" -f sample-data.sql



-- Geography / admin divisions (unified hierarchical `locations` table)
-- We insert explicit ids for the sample data so other seed rows can reference them.
INSERT INTO locations (id, code, name, level, parent_id) VALUES (100,'PV100','KIGALI CITY','PROVINCE', NULL);
INSERT INTO locations (id, code, name, level, parent_id) VALUES (200,'D100','GASABO','DISTRICT',100);
INSERT INTO locations (id, code, name, level, parent_id) VALUES (300,'S100','KIMIRONKO','SECTOR',200);
INSERT INTO locations (id, code, name, level, parent_id) VALUES (400,'C100','KIBAGABAGA','CELL',300);
INSERT INTO locations (id, code, name, level, parent_id) VALUES (500,'V100','RUKURAZO','VILLAGE',400);

-- Departments
INSERT INTO departments (id, name, description) VALUES (100,'Radiology','Radiology Department');

-- Doctors
INSERT INTO doctors (id, first_name, last_name, email, phone_number, specialization, qualification, experience, department_id, availability)
VALUES (100,'Mpumeko','Hussein','H.Mpumeko@email.com','0789009000','General Medicine','MBChB',8,100,'Mon-Fri 9-5');

-- Patients
INSERT INTO patients (id, first_name, last_name, email, phone_number, date_of_birth, gender, address, patient_id, blood_group, medical_history)
VALUES (100,'Sample','Patient','sample.patient@example.com','0789000001','1990-01-01','Female','123 Sample St','P-100','A+','No known history');

-- Person (optional) - reference unified `locations` via location_id (village-level example uses id 500)
INSERT INTO persons (id, first_name, last_name, email, phone_number, location_id)
VALUES (100,'Tim','Admin','tim.admin@email.com','0789000002',500);

-- Medical records
INSERT INTO medical_records (id, patient_id, allergies, conditions, medications, history_notes)
VALUES (100,100,'None','None','None','Initial seed record');

-- Join doctor <-> patient
INSERT INTO doctor_patient (doctor_id, patient_id) VALUES (100,100);

-- Appointments
INSERT INTO appointments (id, appointment_date_time, created_at, diagnosis, notes, payment_method, payment_status, prescription, reason, status, updated_at, doctor_id, patient_id)
VALUES (100, '2025-11-02 09:00:00', now(), NULL, 'Initial seeded appointment', 'Cash', 'UNPAID', NULL, 'Consultation', 'PENDING', NULL, 100, 100);

-- Messages
INSERT INTO messages (id, patient_id, doctor_id, content, created_at)
VALUES (100,100,100,'Hello doctor - Greetings', now());

-- Feedback (optional: typically after an appointment)
INSERT INTO feedbacks (id, appointment_id, rating, comments, created_at)
VALUES (100,100,5,'Excellent service', now());

-- User accounts (passwords are placeholders - adjust for your auth setup)
INSERT INTO user_accounts (id, username, password_hash, role, doctor_id, patient_id)
VALUES (100,'doctor_john','$2a$10$placeholderhash', 'DOCTOR', 100, NULL),
       (101,'patient_sample','$2a$10$placeholderhash', 'PATIENT', NULL, 100);

COMMIT;

-- Quick verification queries (run after the script finishes):
-- SELECT count(*) FROM departments;
-- SELECT * FROM departments ORDER BY id DESC LIMIT 10;
-- SELECT count(*) FROM patients;
-- SELECT id, first_name, last_name, email, phone_number FROM patients ORDER BY id DESC LIMIT 10;
-- SELECT * FROM appointments ORDER BY id DESC LIMIT 10;
