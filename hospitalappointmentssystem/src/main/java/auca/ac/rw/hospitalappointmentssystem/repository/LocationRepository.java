package auca.ac.rw.hospitalappointmentssystem.repository;

import auca.ac.rw.hospitalappointmentssystem.model.Location;
import auca.ac.rw.hospitalappointmentssystem.model.LocationLevel;
import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface LocationRepository extends JpaRepository<Location, Long> {
    List<Location> findByLevel(LocationLevel level);
    List<Location> findByParentId(Long parentId);
}
