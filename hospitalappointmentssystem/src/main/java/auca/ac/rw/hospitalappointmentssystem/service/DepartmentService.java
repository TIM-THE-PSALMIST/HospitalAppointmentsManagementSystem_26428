package auca.ac.rw.hospitalappointmentssystem.service;

import auca.ac.rw.hospitalappointmentssystem.model.Department;
import auca.ac.rw.hospitalappointmentssystem.repository.DepartmentRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.Optional;

@Service
@Transactional
public class DepartmentService {

	@Autowired
	private DepartmentRepository departmentRepository;

	public Page<Department> getAllDepartments(Pageable pageable) { return departmentRepository.findAll(pageable); }
	public Optional<Department> getDepartmentById(Long id) { return departmentRepository.findById(id); }
	public Department createDepartment(Department department) {
		if (departmentRepository.existsByName(department.getName())) {
			throw new RuntimeException("Department with name '" + department.getName() + "' already exists");
		}
		return departmentRepository.save(department);
	}
	public Department updateDepartment(Long id, Department details) {
		Department d = departmentRepository.findById(id).orElseThrow(() -> new RuntimeException("Department not found"));
		if (!d.getName().equals(details.getName()) && departmentRepository.existsByName(details.getName())) {
			throw new RuntimeException("Department with name '" + details.getName() + "' already exists");
		}
		d.setName(details.getName());
		d.setDescription(details.getDescription());
		return departmentRepository.save(d);
	}
	public void deleteDepartment(Long id) { departmentRepository.deleteById(id); }
}



