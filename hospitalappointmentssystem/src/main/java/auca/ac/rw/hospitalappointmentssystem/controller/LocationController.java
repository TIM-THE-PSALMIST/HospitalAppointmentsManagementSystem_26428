package auca.ac.rw.hospitalappointmentssystem.controller;

import auca.ac.rw.hospitalappointmentssystem.model.Location;
import auca.ac.rw.hospitalappointmentssystem.model.LocationLevel;
import auca.ac.rw.hospitalappointmentssystem.service.LocationService;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import java.net.URI;
import java.util.List;

@RestController
@RequestMapping("/api/locations")
public class LocationController {

    @Autowired
    private LocationService locationService;

    @GetMapping
    public List<Location> getAll() {
        return locationService.findAll();
    }

    @GetMapping("/{id}")
    public ResponseEntity<Location> getById(@PathVariable Long id) {
        return ResponseEntity.ok(locationService.getById(id));
    }

    @GetMapping("/level/{level}")
    public List<Location> getByLevel(@PathVariable LocationLevel level) {
        return locationService.findByLevel(level);
    }

    @GetMapping("/parent/{parentId}")
    public List<Location> getByParent(@PathVariable Long parentId) {
        return locationService.findByParentId(parentId);
    }

    @PostMapping
    public ResponseEntity<Location> create(@RequestBody LocationRequest req) {
        Location l = new Location();
        l.setName(req.getName());
        l.setCode(req.getCode());
        if (req.getLevel() != null) l.setLevel(LocationLevel.valueOf(req.getLevel()));
        if (req.getParentId() != null) l.setParent(locationService.getById(req.getParentId()));
        Location saved = locationService.create(l);
        URI uri = ServletUriComponentsBuilder.fromCurrentRequest().path("/{id}").buildAndExpand(saved.getId()).toUri();
        return ResponseEntity.created(uri).body(saved);
    }

    @PutMapping("/{id}")
    public ResponseEntity<Location> update(@PathVariable Long id, @RequestBody LocationRequest req) {
        Location in = new Location();
        in.setName(req.getName());
        in.setCode(req.getCode());
        if (req.getLevel() != null) in.setLevel(LocationLevel.valueOf(req.getLevel()));
        if (req.getParentId() != null) in.setParent(locationService.getById(req.getParentId()));
        Location updated = locationService.update(id, in);
        return ResponseEntity.ok(updated);
    }

    @DeleteMapping("/{id}")
    public ResponseEntity<Void> delete(@PathVariable Long id) {
        locationService.delete(id);
        return ResponseEntity.noContent().build();
    }

    public static class LocationRequest {
        private String name;
        private String code;
        private String level; // enum name
        private Long parentId;

        public String getName() { return name; }
        public void setName(String name) { this.name = name; }
        public String getCode() { return code; }
        public void setCode(String code) { this.code = code; }
        public String getLevel() { return level; }
        public void setLevel(String level) { this.level = level; }
        public Long getParentId() { return parentId; }
        public void setParentId(Long parentId) { this.parentId = parentId; }
    }
}
