package auca.ac.rw.hospitalappointmentssystem.repository;

import auca.ac.rw.hospitalappointmentssystem.model.Person;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.Optional;

@Repository
public interface PersonRepository extends JpaRepository<Person, Long> {
	Optional<Person> findByEmail(String email);
	boolean existsByEmail(String email);
	Page<Person> findByLocation_Code(String code, Pageable pageable);
	Page<Person> findByLocation_Name(String name, Pageable pageable);
}



