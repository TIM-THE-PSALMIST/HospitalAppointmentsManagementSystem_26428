package auca.ac.rw.hospitalappointmentssystem.controller;

import auca.ac.rw.hospitalappointmentssystem.model.Patient;
import auca.ac.rw.hospitalappointmentssystem.service.PatientService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/patients")
@CrossOrigin(origins = "http://localhost:5173")
public class PatientController {

	@Autowired private PatientService patientService;

	@GetMapping
	public ResponseEntity<Page<Patient>> getAll(@PageableDefault(size = 20) Pageable pageable) {
		try { return ResponseEntity.ok(patientService.getAllPatients(pageable)); }
		catch (Exception e) { return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build(); }
	}

	@GetMapping("/{id}")
	public ResponseEntity<Patient> get(@PathVariable Long id) { return patientService.getPatientById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build()); }

	@PostMapping
	public ResponseEntity<?> create(@RequestBody Patient p) {
		try { return ResponseEntity.status(HttpStatus.CREATED).body(patientService.createPatient(p)); }
		catch (RuntimeException e) { return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage()); }
	}

	@PutMapping("/{id}")
	public ResponseEntity<?> update(@PathVariable Long id, @RequestBody Patient p) {
		try { return ResponseEntity.ok(patientService.updatePatient(id, p)); }
		catch (RuntimeException e) { return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage()); }
	}

	@DeleteMapping("/{id}")
	public ResponseEntity<?> delete(@PathVariable Long id) { patientService.deletePatient(id); return ResponseEntity.ok().build(); }

	@GetMapping("/search")
	public ResponseEntity<List<Patient>> search(@RequestParam String query) { return ResponseEntity.ok(patientService.searchPatients(query)); }
}



