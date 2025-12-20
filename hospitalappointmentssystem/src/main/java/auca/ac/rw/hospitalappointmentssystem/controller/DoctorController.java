package auca.ac.rw.hospitalappointmentssystem.controller;

import auca.ac.rw.hospitalappointmentssystem.model.Doctor;
import auca.ac.rw.hospitalappointmentssystem.service.DoctorService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;
import java.util.Map;

@RestController
@RequestMapping("/api/doctors")
@CrossOrigin(origins = "*")
public class DoctorController {

	@Autowired private DoctorService doctorService;

	@GetMapping
	public ResponseEntity<Page<Doctor>> getAll(@PageableDefault(size = 20) Pageable pageable) {
		try { return ResponseEntity.ok(doctorService.getAllDoctors(pageable)); }
		catch (Exception e) { return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build(); }
	}

	@GetMapping("/{id}")
	public ResponseEntity<Doctor> get(@PathVariable Long id) {
		return doctorService.getDoctorById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build());
	}

	@PostMapping
	public ResponseEntity<?> create(@RequestBody Doctor d) {
		try { return ResponseEntity.status(HttpStatus.CREATED).body(doctorService.createDoctor(d)); }
		catch (RuntimeException e) { return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage()); }
	}

	@PutMapping("/{id}")
	public ResponseEntity<?> update(@PathVariable Long id, @RequestBody Doctor d) {
		try { return ResponseEntity.ok(doctorService.updateDoctor(id, d)); }
		catch (RuntimeException e) { return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage()); }
	}

	@DeleteMapping("/{id}")
	public ResponseEntity<?> delete(@PathVariable Long id) {
		doctorService.deleteDoctor(id);
		return ResponseEntity.ok().build();
	}

	@GetMapping("/department/{departmentId}")
	public ResponseEntity<List<Doctor>> byDept(@PathVariable Long departmentId) { return ResponseEntity.ok(doctorService.getDoctorsByDepartment(departmentId)); }

	@GetMapping("/specialization/{specialization}")
	public ResponseEntity<List<Doctor>> bySpec(@PathVariable String specialization) { return ResponseEntity.ok(doctorService.getDoctorsBySpecialization(specialization)); }

	@GetMapping("/search")
	public ResponseEntity<List<Doctor>> search(@RequestParam String query) { return ResponseEntity.ok(doctorService.searchDoctors(query)); }

	@PatchMapping("/{id}/availability")
	public ResponseEntity<?> availability(@PathVariable Long id, @RequestBody Map<String, String> payload) {
		try { return ResponseEntity.ok(doctorService.updateAvailability(id, payload.get("availability"))); }
		catch (RuntimeException e) { return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage()); }
	}
}



