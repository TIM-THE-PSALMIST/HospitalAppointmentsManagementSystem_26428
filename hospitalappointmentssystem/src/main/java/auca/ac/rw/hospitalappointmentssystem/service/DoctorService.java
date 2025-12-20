package auca.ac.rw.hospitalappointmentssystem.service;

import auca.ac.rw.hospitalappointmentssystem.model.Department;
import auca.ac.rw.hospitalappointmentssystem.model.Doctor;
import auca.ac.rw.hospitalappointmentssystem.repository.DepartmentRepository;
import auca.ac.rw.hospitalappointmentssystem.repository.DoctorRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.Optional;

@Service
@Transactional
public class DoctorService {

	@Autowired private DoctorRepository doctorRepository;
	@Autowired private DepartmentRepository departmentRepository;

	public Page<Doctor> getAllDoctors(Pageable pageable) { return doctorRepository.findAll(pageable); }
	public Optional<Doctor> getDoctorById(Long id) { return doctorRepository.findById(id); }
	public Doctor createDoctor(Doctor doctor) {
		if (doctorRepository.existsByEmail(doctor.getEmail())) { throw new RuntimeException("Doctor email exists"); }
		Department dep = departmentRepository.findById(doctor.getDepartment().getId())
			.orElseThrow(() -> new RuntimeException("Department not found"));
		doctor.setDepartment(dep);
		return doctorRepository.save(doctor);
	}
	public Doctor updateDoctor(Long id, Doctor details) {
		Doctor d = doctorRepository.findById(id).orElseThrow(() -> new RuntimeException("Doctor not found"));
		if (!d.getEmail().equals(details.getEmail()) && doctorRepository.existsByEmail(details.getEmail())) {
			throw new RuntimeException("Doctor email exists");
		}
		d.setFirstName(details.getFirstName());
		d.setLastName(details.getLastName());
		d.setEmail(details.getEmail());
		d.setPhoneNumber(details.getPhoneNumber());
		d.setSpecialization(details.getSpecialization());
		d.setQualification(details.getQualification());
		d.setExperience(details.getExperience());
		d.setAvailability(details.getAvailability());
		if (details.getDepartment() != null && details.getDepartment().getId() != null) {
			Department dep = departmentRepository.findById(details.getDepartment().getId())
				.orElseThrow(() -> new RuntimeException("Department not found"));
			d.setDepartment(dep);
		}
		return doctorRepository.save(d);
	}
	public void deleteDoctor(Long id) { doctorRepository.deleteById(id); }
	public List<Doctor> getDoctorsByDepartment(Long departmentId) { return doctorRepository.findByDepartmentId(departmentId); }
	public List<Doctor> getDoctorsBySpecialization(String specialization) { return doctorRepository.findBySpecialization(specialization); }
	public List<Doctor> searchDoctors(String q) { return doctorRepository.findByFirstNameContainingIgnoreCaseOrLastNameContainingIgnoreCase(q, q); }
	public Doctor updateAvailability(Long id, String availability) {
		Doctor d = doctorRepository.findById(id).orElseThrow(() -> new RuntimeException("Doctor not found"));
		d.setAvailability(availability);
		return doctorRepository.save(d);
	}
}



