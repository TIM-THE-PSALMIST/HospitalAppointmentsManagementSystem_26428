package auca.ac.rw.hospitalappointmentssystem.model;

import jakarta.persistence.*;

@Entity
@Table(name = "medical_records")
public class MedicalRecord {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	@OneToOne
	@JoinColumn(name = "patient_id", nullable = false, unique = true)
	private Patient patient;

	@Lob
	private String allergies;

	@Lob
	private String conditions;

	@Lob
	private String medications;

	@Lob
	private String historyNotes;

	public Long getId() { return id; }
	public void setId(Long id) { this.id = id; }
	public Patient getPatient() { return patient; }
	public void setPatient(Patient patient) { this.patient = patient; }
	public String getAllergies() { return allergies; }
	public void setAllergies(String allergies) { this.allergies = allergies; }
	public String getConditions() { return conditions; }
	public void setConditions(String conditions) { this.conditions = conditions; }
	public String getMedications() { return medications; }
	public void setMedications(String medications) { this.medications = medications; }
	public String getHistoryNotes() { return historyNotes; }
	public void setHistoryNotes(String historyNotes) { this.historyNotes = historyNotes; }
}



