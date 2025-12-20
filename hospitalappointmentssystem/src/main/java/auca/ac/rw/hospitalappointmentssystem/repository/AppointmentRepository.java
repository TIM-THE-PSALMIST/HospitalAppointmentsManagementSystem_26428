package auca.ac.rw.hospitalappointmentssystem.repository;

import auca.ac.rw.hospitalappointmentssystem.model.Appointment;
import auca.ac.rw.hospitalappointmentssystem.model.AppointmentStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface AppointmentRepository extends JpaRepository<Appointment, Long> {
	List<Appointment> findByPatientId(Long patientId);
	List<Appointment> findByDoctorId(Long doctorId);
	List<Appointment> findByStatus(AppointmentStatus status);
	List<Appointment> findByAppointmentDateTimeBetween(LocalDateTime startDateTime, LocalDateTime endDateTime);
	List<Appointment> findByDoctorIdAndAppointmentDateTime(Long doctorId, LocalDateTime appointmentDateTime);
	List<Appointment> findByDoctorIdAndStatus(Long doctorId, AppointmentStatus status);
	List<Appointment> findByPatientIdAndStatus(Long patientId, AppointmentStatus status);
}



