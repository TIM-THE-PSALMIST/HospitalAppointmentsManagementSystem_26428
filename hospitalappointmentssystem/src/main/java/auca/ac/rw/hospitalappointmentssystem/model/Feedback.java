package auca.ac.rw.hospitalappointmentssystem.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import jakarta.validation.constraints.NotBlank;
import java.time.LocalDateTime;

@Entity
@Table(name = "feedbacks")
public class Feedback {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	@OneToOne
	@JoinColumn(name = "appointment_id", nullable = false, unique = true)
	private Appointment appointment;

	@Min(1)
	@Max(5)
	private int rating;

	@NotBlank
	private String comments;

	private LocalDateTime createdAt = LocalDateTime.now();

	public Long getId() { return id; }
	public void setId(Long id) { this.id = id; }
	public Appointment getAppointment() { return appointment; }
	public void setAppointment(Appointment appointment) { this.appointment = appointment; }
	public int getRating() { return rating; }
	public void setRating(int rating) { this.rating = rating; }
	public String getComments() { return comments; }
	public void setComments(String comments) { this.comments = comments; }
	public LocalDateTime getCreatedAt() { return createdAt; }
	public void setCreatedAt(LocalDateTime createdAt) { this.createdAt = createdAt; }
}


