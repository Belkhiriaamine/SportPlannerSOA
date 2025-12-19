package com.sportplanner.controller;

import com.sportplanner.model.ActiviteSportive;
import com.sportplanner.service.ActiviteSportiveService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/activites")
@CrossOrigin("*")
public class ActiviteSportiveController {

    private final ActiviteSportiveService service;

    public ActiviteSportiveController(ActiviteSportiveService service) {
        this.service = service;
    }

    @PostMapping
    public ActiviteSportive create(@RequestBody ActiviteSportive activite) {
        return service.create(activite);
    }

    @GetMapping
    public List<ActiviteSportive> getAll() {
        return service.getAll();
    }

    @GetMapping("/{id}")
    public ActiviteSportive getById(@PathVariable Long id) {
        return service.getById(id);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }

    @PutMapping("/{id}/toggle-atteinte")
    public ActiviteSportive toggleAtteinte(@PathVariable Long id) {
        return service.toggleAtteinte(id);
    }

}
