package auca.ac.rw.hospitalappointmentssystem.repository;

import auca.ac.rw.hospitalappointmentssystem.model.Doctor;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface DoctorRepository extends JpaRepository<Doctor, Long> {
	Optional<Doctor> findByEmail(String email);
	boolean existsByEmail(String email);
	List<Doctor> findByDepartmentId(Long departmentId);
	List<Doctor> findBySpecialization(String specialization);
	List<Doctor> findByFirstNameContainingIgnoreCaseOrLastNameContainingIgnoreCase(String firstName, String lastName);
}



