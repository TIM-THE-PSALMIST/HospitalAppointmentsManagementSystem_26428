package auca.ac.rw.hospitalappointmentssystem.controller;

import auca.ac.rw.hospitalappointmentssystem.model.Department;
import auca.ac.rw.hospitalappointmentssystem.service.DepartmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/departments")
@CrossOrigin(origins = "*")
public class DepartmentController {

	@Autowired private DepartmentService departmentService;

	@GetMapping
	public ResponseEntity<Page<Department>> getAll(@PageableDefault(size = 20) Pageable pageable) {
		try { return ResponseEntity.ok(departmentService.getAllDepartments(pageable)); }
		catch (Exception e) { return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build(); }
	}

	@GetMapping("/{id}")
	public ResponseEntity<Department> get(@PathVariable Long id) {
		return departmentService.getDepartmentById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
	}

	@PostMapping
	public ResponseEntity<?> create(@RequestBody Department d) {
		try { return ResponseEntity.status(HttpStatus.CREATED).body(departmentService.createDepartment(d)); }
		catch (RuntimeException e) { return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage()); }
	}

	@PutMapping("/{id}")
	public ResponseEntity<?> update(@PathVariable Long id, @RequestBody Department d) {
		try { return ResponseEntity.ok(departmentService.updateDepartment(id, d)); }
		catch (RuntimeException e) { return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage()); }
	}

	@DeleteMapping("/{id}")
	public ResponseEntity<?> delete(@PathVariable Long id) {
		departmentService.deleteDepartment(id);
		return ResponseEntity.ok().build();
	}
}



