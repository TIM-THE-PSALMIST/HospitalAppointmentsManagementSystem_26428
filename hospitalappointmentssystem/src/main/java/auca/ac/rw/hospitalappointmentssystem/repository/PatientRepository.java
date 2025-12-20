package auca.ac.rw.hospitalappointmentssystem.repository;

import auca.ac.rw.hospitalappointmentssystem.model.Patient;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface PatientRepository extends JpaRepository<Patient, Long> {
	Optional<Patient> findByEmail(String email);
	Optional<Patient> findByPatientId(String patientId);
	boolean existsByEmail(String email);
	boolean existsByPatientId(String patientId);
	List<Patient> findByFirstNameContainingIgnoreCaseOrLastNameContainingIgnoreCase(String firstName, String lastName);
}


