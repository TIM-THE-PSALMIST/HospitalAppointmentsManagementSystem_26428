package auca.ac.rw.hospitalappointmentssystem.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;
import java.time.LocalDateTime;

@Entity
@Table(name = "appointments")
public class Appointment {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	@ManyToOne(fetch = FetchType.EAGER)
	@JoinColumn(name = "patient_id", nullable = false)
	@NotNull(message = "Patient is required")
	private Patient patient;

	@ManyToOne(fetch = FetchType.EAGER)
	@JoinColumn(name = "doctor_id", nullable = false)
	@NotNull(message = "Doctor is required")
	private Doctor doctor;

	@Column(nullable = false)
	@NotNull(message = "Appointment date and time is required")
	private LocalDateTime appointmentDateTime;

	private String reason;

	@Enumerated(EnumType.STRING)
	@Column(nullable = false)
	private AppointmentStatus status = AppointmentStatus.PENDING;

	private String notes;
	private String diagnosis;
	private String prescription;

	@Enumerated(EnumType.STRING)
	@Column(nullable = false)
	private PaymentStatus paymentStatus = PaymentStatus.UNPAID;

	private String paymentMethod;

	private LocalDateTime createdAt = LocalDateTime.now();
	private LocalDateTime updatedAt;

	@PreUpdate
	protected void onUpdate() { this.updatedAt = LocalDateTime.now(); }

	public Long getId() { return id; }
	public void setId(Long id) { this.id = id; }
	public Patient getPatient() { return patient; }
	public void setPatient(Patient patient) { this.patient = patient; }
	public Doctor getDoctor() { return doctor; }
	public void setDoctor(Doctor doctor) { this.doctor = doctor; }
	public LocalDateTime getAppointmentDateTime() { return appointmentDateTime; }
	public void setAppointmentDateTime(LocalDateTime appointmentDateTime) { this.appointmentDateTime = appointmentDateTime; }
	public String getReason() { return reason; }
	public void setReason(String reason) { this.reason = reason; }
	public AppointmentStatus getStatus() { return status; }
	public void setStatus(AppointmentStatus status) { this.status = status; }
	public String getNotes() { return notes; }
	public void setNotes(String notes) { this.notes = notes; }
	public String getDiagnosis() { return diagnosis; }
	public void setDiagnosis(String diagnosis) { this.diagnosis = diagnosis; }
	public String getPrescription() { return prescription; }
	public void setPrescription(String prescription) { this.prescription = prescription; }
	public PaymentStatus getPaymentStatus() { return paymentStatus; }
	public void setPaymentStatus(PaymentStatus paymentStatus) { this.paymentStatus = paymentStatus; }
	public String getPaymentMethod() { return paymentMethod; }
	public void setPaymentMethod(String paymentMethod) { this.paymentMethod = paymentMethod; }
	public LocalDateTime getCreatedAt() { return createdAt; }
	public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
	public LocalDateTime getUpdatedAt() { return updatedAt; }
	public void setUpdatedAt(LocalDateTime updatedAt) { this.updatedAt = updatedAt; }
}



