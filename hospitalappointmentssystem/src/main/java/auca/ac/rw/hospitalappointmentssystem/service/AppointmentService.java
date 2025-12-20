package auca.ac.rw.hospitalappointmentssystem.service;

import auca.ac.rw.hospitalappointmentssystem.model.*;
import auca.ac.rw.hospitalappointmentssystem.repository.AppointmentRepository;
import auca.ac.rw.hospitalappointmentssystem.repository.DoctorRepository;
import auca.ac.rw.hospitalappointmentssystem.repository.PatientRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class AppointmentService {

	@Autowired private AppointmentRepository appointmentRepository;
	@Autowired private PatientRepository patientRepository;
	@Autowired private DoctorRepository doctorRepository;

	public Page<Appointment> getAllAppointments(Pageable pageable) { return appointmentRepository.findAll(pageable); }
	public Optional<Appointment> getAppointmentById(Long id) { return appointmentRepository.findById(id); }
	public Appointment createAppointment(Appointment appt) {
		Patient p = patientRepository.findById(appt.getPatient().getId()).orElseThrow(() -> new RuntimeException("Patient not found"));
		Doctor d = doctorRepository.findById(appt.getDoctor().getId()).orElseThrow(() -> new RuntimeException("Doctor not found"));
		List<Appointment> conflicts = appointmentRepository.findByDoctorIdAndAppointmentDateTime(d.getId(), appt.getAppointmentDateTime());
		if (!conflicts.isEmpty()) { throw new RuntimeException("Doctor already has an appointment at this time"); }
		appt.setPatient(p);
		appt.setDoctor(d);
		appt.setCreatedAt(LocalDateTime.now());
		return appointmentRepository.save(appt);
	}
	public Appointment updateAppointment(Long id, Appointment details) {
		Appointment a = appointmentRepository.findById(id).orElseThrow(() -> new RuntimeException("Appointment not found"));
		if (details.getPatient() != null && details.getPatient().getId() != null) {
			Patient p = patientRepository.findById(details.getPatient().getId()).orElseThrow(() -> new RuntimeException("Patient not found"));
			a.setPatient(p);
		}
		if (details.getDoctor() != null && details.getDoctor().getId() != null) {
			Doctor d = doctorRepository.findById(details.getDoctor().getId()).orElseThrow(() -> new RuntimeException("Doctor not found"));
			a.setDoctor(d);
		}
		if (details.getAppointmentDateTime() != null) { a.setAppointmentDateTime(details.getAppointmentDateTime()); }
		if (details.getReason() != null) { a.setReason(details.getReason()); }
		if (details.getStatus() != null) { a.setStatus(details.getStatus()); }
		if (details.getNotes() != null) { a.setNotes(details.getNotes()); }
		if (details.getDiagnosis() != null) { a.setDiagnosis(details.getDiagnosis()); }
		if (details.getPrescription() != null) { a.setPrescription(details.getPrescription()); }
		if (details.getPaymentMethod() != null) { a.setPaymentMethod(details.getPaymentMethod()); }
		if (details.getPaymentStatus() != null) { a.setPaymentStatus(details.getPaymentStatus()); }
		a.setUpdatedAt(LocalDateTime.now());
		return appointmentRepository.save(a);
	}
	public void deleteAppointment(Long id) { appointmentRepository.deleteById(id); }
	public Appointment markCompleted(Long id) {
		Appointment a = appointmentRepository.findById(id).orElseThrow(() -> new RuntimeException("Appointment not found"));
		if (a.getPaymentStatus() != PaymentStatus.PAID) { throw new RuntimeException("Cannot complete before payment is PAID"); }
		a.setStatus(AppointmentStatus.COMPLETED);
		a.setUpdatedAt(LocalDateTime.now());
		return appointmentRepository.save(a);
	}
	public Appointment updatePayment(Long id, String status, String method) {
		Appointment a = appointmentRepository.findById(id).orElseThrow(() -> new RuntimeException("Appointment not found"));
		if (status != null) { a.setPaymentStatus(PaymentStatus.valueOf(status)); }
		if (method != null) { a.setPaymentMethod(method); }
		a.setUpdatedAt(LocalDateTime.now());
		return appointmentRepository.save(a);
	}
}



