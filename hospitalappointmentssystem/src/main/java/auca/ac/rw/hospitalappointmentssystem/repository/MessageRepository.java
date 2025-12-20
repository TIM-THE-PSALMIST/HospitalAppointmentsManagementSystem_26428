package auca.ac.rw.hospitalappointmentssystem.repository;

import auca.ac.rw.hospitalappointmentssystem.model.Message;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

@Repository
public interface MessageRepository extends JpaRepository<Message, Long> {
	Page<Message> findByPatientId(Long patientId, Pageable pageable);
	Page<Message> findByDoctorId(Long doctorId, Pageable pageable);
}



