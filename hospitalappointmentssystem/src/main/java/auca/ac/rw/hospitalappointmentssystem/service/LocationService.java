package auca.ac.rw.hospitalappointmentssystem.service;

import auca.ac.rw.hospitalappointmentssystem.model.Location;
import auca.ac.rw.hospitalappointmentssystem.model.LocationLevel;
import auca.ac.rw.hospitalappointmentssystem.repository.LocationRepository;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;

@Service
@Transactional
public class LocationService {

    @Autowired
    private LocationRepository locationRepository;

    public List<Location> findAll() { return locationRepository.findAll(); }

    public Location getById(Long id) { return locationRepository.findById(id).orElseThrow(() -> new RuntimeException("Location not found")); }

    public List<Location> findByLevel(LocationLevel level) { return locationRepository.findByLevel(level); }

    public List<Location> findByParentId(Long parentId) { return locationRepository.findByParentId(parentId); }

    public Location create(Location l) { return locationRepository.save(l); }

    public Location update(Long id, Location in) {
        Location l = getById(id);
        l.setName(in.getName());
        l.setCode(in.getCode());
        l.setLevel(in.getLevel());
        l.setParent(in.getParent());
        return locationRepository.save(l);
    }

    public void delete(Long id) { locationRepository.deleteById(id); }
}
