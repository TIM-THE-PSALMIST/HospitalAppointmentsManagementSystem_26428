package auca.ac.rw.hospitalappointmentssystem.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import java.util.ArrayList;
import java.util.List;

@Entity
@Table(name = "doctors")
public class Doctor {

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
	@Column(nullable = false, unique = true)
	private String email;

	@Pattern(regexp = "\\d{10}", message = "Phone number must be 10 digits")
	private String phoneNumber;

	private String specialization;

	@Column(nullable = false)
	private String qualification;

	private Integer experience;

	@ManyToOne(fetch = FetchType.EAGER)
	@JoinColumn(name = "department_id", nullable = false)
	private Department department;

	@OneToMany(mappedBy = "doctor", cascade = CascadeType.ALL, orphanRemoval = true)
	private List<Appointment> appointments = new ArrayList<>();

	@ManyToMany
	@JoinTable(name = "doctor_patient",
		joinColumns = @JoinColumn(name = "doctor_id"),
		inverseJoinColumns = @JoinColumn(name = "patient_id"))
	private List<Patient> patients = new ArrayList<>();

	private String availability;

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
	public String getSpecialization() { return specialization; }
	public void setSpecialization(String specialization) { this.specialization = specialization; }
	public String getQualification() { return qualification; }
	public void setQualification(String qualification) { this.qualification = qualification; }
	public Integer getExperience() { return experience; }
	public void setExperience(Integer experience) { this.experience = experience; }
	public Department getDepartment() { return department; }
	public void setDepartment(Department department) { this.department = department; }
	public List<Appointment> getAppointments() { return appointments; }
	public void setAppointments(List<Appointment> appointments) { this.appointments = appointments; }
	public List<Patient> getPatients() { return patients; }
	public void setPatients(List<Patient> patients) { this.patients = patients; }
	public String getAvailability() { return availability; }
	public void setAvailability(String availability) { this.availability = availability; }
}




