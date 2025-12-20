package auca.ac.rw.hospitalappointmentssystem.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import java.time.LocalDate;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "patients")
public class Patient {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	@NotBlank(message = "First name is required")
	@Column(nullable = false)
	private String firstName;

	@NotBlank(message = "Last name is required")
	@Column(nullable = false)
	private String lastName;

	@Email(message = "Email should be valid")
	@Column(unique = true)
	private String email;

	@Pattern(regexp = "\\d{10}", message = "Phone number must be 10 digits")
	@Column(nullable = false)
	private String phoneNumber;

	private LocalDate dateOfBirth;
	private String gender;
	private String address;

	@Column(unique = true)
	private String patientId;

	private String bloodGroup;
	private String medicalHistory;

	@OneToMany(mappedBy = "patient", cascade = CascadeType.ALL, orphanRemoval = true)
	private List<Appointment> appointments = new ArrayList<>();

	@OneToOne(mappedBy = "patient", cascade = CascadeType.ALL, orphanRemoval = true)
	private MedicalRecord medicalRecord;

	@ManyToMany(mappedBy = "patients")
	private List<Doctor> doctors = new ArrayList<>();

	public Long getId() { return id; }
	public void setId(Long id) { this.id = id; }
	public String getFirstName() { return firstName; }
	public void setFirstName(String firstName) { this.firstName = firstName; }
	public String getLastName() { return lastName; }
	public void setLastName(String lastName) { this.lastName = lastName; }
	public String getEmail() { return email; }
	public void setEmail(String email) { this.email = email; }
	public String getPhoneNumber() { return phoneNumber; }
	public void setPhoneNumber(String phoneNumber) { this.phoneNumber = phoneNumber; }
	public LocalDate getDateOfBirth() { return dateOfBirth; }
	public void setDateOfBirth(LocalDate dateOfBirth) { this.dateOfBirth = dateOfBirth; }
	public String getGender() { return gender; }
	public void setGender(String gender) { this.gender = gender; }
	public String getAddress() { return address; }
	public void setAddress(String address) { this.address = address; }
	public String getPatientId() { return patientId; }
	public void setPatientId(String patientId) { this.patientId = patientId; }
	public String getBloodGroup() { return bloodGroup; }
	public void setBloodGroup(String bloodGroup) { this.bloodGroup = bloodGroup; }
	public String getMedicalHistory() { return medicalHistory; }
	public void setMedicalHistory(String medicalHistory) { this.medicalHistory = medicalHistory; }
	public List<Appointment> getAppointments() { return appointments; }
	public void setAppointments(List<Appointment> appointments) { this.appointments = appointments; }
	public MedicalRecord getMedicalRecord() { return medicalRecord; }
	public void setMedicalRecord(MedicalRecord medicalRecord) { this.medicalRecord = medicalRecord; }
	public List<Doctor> getDoctors() { return doctors; }
	public void setDoctors(List<Doctor> doctors) { this.doctors = doctors; }
}



