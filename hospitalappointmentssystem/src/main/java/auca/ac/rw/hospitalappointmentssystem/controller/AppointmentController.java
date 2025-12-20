package auca.ac.rw.hospitalappointmentssystem.controller;

import auca.ac.rw.hospitalappointmentssystem.model.Appointment;
import auca.ac.rw.hospitalappointmentssystem.service.AppointmentService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.web.PageableDefault;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.util.Map;

@RestController
@RequestMapping("/api/appointments")
@CrossOrigin(origins = "*")
public class AppointmentController {

	@Autowired private AppointmentService appointmentService;

	@GetMapping
	public ResponseEntity<Page<Appointment>> getAll(@PageableDefault(size = 20) Pageable pageable) {
		try { return ResponseEntity.ok(appointmentService.getAllAppointments(pageable)); }
		catch (Exception e) { return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).build(); }
	}

	@GetMapping("/{id}")
	public ResponseEntity<Appointment> get(@PathVariable Long id) { return appointmentService.getAppointmentById(id).map(ResponseEntity::ok).orElse(ResponseEntity.notFound().build()); }

	@PostMapping
	public ResponseEntity<?> create(@RequestBody Appointment a) { try { return ResponseEntity.status(HttpStatus.CREATED).body(appointmentService.createAppointment(a)); } catch (RuntimeException e) { return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage()); } }

	@PutMapping("/{id}")
	public ResponseEntity<?> update(@PathVariable Long id, @RequestBody Appointment a) { try { return ResponseEntity.ok(appointmentService.updateAppointment(id, a)); } catch (RuntimeException e) { return ResponseEntity.status(HttpStatus.NOT_FOUND).body(e.getMessage()); } }

	@DeleteMapping("/{id}")
	public ResponseEntity<?> delete(@PathVariable Long id) { appointmentService.deleteAppointment(id); return ResponseEntity.ok().build(); }

	@PatchMapping("/{id}/complete")
	public ResponseEntity<?> complete(@PathVariable Long id) { try { return ResponseEntity.ok(appointmentService.markCompleted(id)); } catch (RuntimeException e) { return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage()); } }

	@PatchMapping("/{id}/payment")
	public ResponseEntity<?> payment(@PathVariable Long id, @RequestBody Map<String, String> payload) { try { return ResponseEntity.ok(appointmentService.updatePayment(id, payload.get("status"), payload.get("method"))); } catch (RuntimeException e) { return ResponseEntity.status(HttpStatus.BAD_REQUEST).body(e.getMessage()); } }
}



