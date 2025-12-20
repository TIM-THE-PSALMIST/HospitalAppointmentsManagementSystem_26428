package auca.ac.rw.hospitalappointmentssystem.service;

import auca.ac.rw.hospitalappointmentssystem.model.Patient;
import auca.ac.rw.hospitalappointmentssystem.repository.PatientRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class PatientService {

	@Autowired private PatientRepository patientRepository;

	public Page<Patient> getAllPatients(Pageable pageable) { return patientRepository.findAll(pageable); }
	public Optional<Patient> getPatientById(Long id) { return patientRepository.findById(id); }
	public Patient createPatient(Patient p) {
		if (p.getEmail() != null && !p.getEmail().isEmpty() && patientRepository.existsByEmail(p.getEmail())) {
			throw new RuntimeException("Patient email exists");
		}
		if (p.getPatientId() != null && !p.getPatientId().isEmpty() && patientRepository.existsByPatientId(p.getPatientId())) {
			throw new RuntimeException("PatientId exists");
		}
		return patientRepository.save(p);
	}
	public Patient updatePatient(Long id, Patient d) {
		Patient p = patientRepository.findById(id).orElseThrow(() -> new RuntimeException("Patient not found"));
		if (d.getEmail() != null && !d.getEmail().equals(p.getEmail()) && patientRepository.existsByEmail(d.getEmail())) {
			throw new RuntimeException("Patient email exists");
		}
		if (d.getPatientId() != null && !d.getPatientId().equals(p.getPatientId()) && patientRepository.existsByPatientId(d.getPatientId())) {
			throw new RuntimeException("PatientId exists");
		}
		p.setFirstName(d.getFirstName());
		p.setLastName(d.getLastName());
		p.setEmail(d.getEmail());
		p.setPhoneNumber(d.getPhoneNumber());
		p.setDateOfBirth(d.getDateOfBirth());
		p.setGender(d.getGender());
		p.setAddress(d.getAddress());
		p.setPatientId(d.getPatientId());
		p.setBloodGroup(d.getBloodGroup());
		p.setMedicalHistory(d.getMedicalHistory());
		return patientRepository.save(p);
	}
	public void deletePatient(Long id) { patientRepository.deleteById(id); }
	public List<Patient> searchPatients(String q) { return patientRepository.findByFirstNameContainingIgnoreCaseOrLastNameContainingIgnoreCase(q, q); }
}



