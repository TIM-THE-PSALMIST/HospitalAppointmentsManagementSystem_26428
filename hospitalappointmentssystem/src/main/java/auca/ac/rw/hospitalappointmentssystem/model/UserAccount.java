package auca.ac.rw.hospitalappointmentssystem.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;

@Entity
@Table(name = "user_accounts")
public class UserAccount {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	@NotBlank
	@Column(nullable = false, unique = true)
	private String username;

	@NotBlank
	@Column(nullable = false)
	private String passwordHash;

	@Enumerated(EnumType.STRING)
	@Column(nullable = false)
	private Role role;

	@OneToOne
	@JoinColumn(name = "doctor_id", unique = true)
	private Doctor doctor;

	@OneToOne
	@JoinColumn(name = "patient_id", unique = true)
	private Patient patient;

	public Long getId() { return id; }
	public void setId(Long id) { this.id = id; }
	public String getUsername() { return username; }
	public void setUsername(String username) { this.username = username; }
	public String getPasswordHash() { return passwordHash; }
	public void setPasswordHash(String passwordHash) { this.passwordHash = passwordHash; }
	public Role getRole() { return role; }
	public void setRole(Role role) { this.role = role; }
	public Doctor getDoctor() { return doctor; }
	public void setDoctor(Doctor doctor) { this.doctor = doctor; }
	public Patient getPatient() { return patient; }
	public void setPatient(Patient patient) { this.patient = patient; }
}



