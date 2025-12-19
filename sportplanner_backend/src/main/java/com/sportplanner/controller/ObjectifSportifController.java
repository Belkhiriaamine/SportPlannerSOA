package com.sportplanner.controller;

import com.sportplanner.model.ObjectifSportif;
import com.sportplanner.service.ObjectifSportifService;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/objectifs")
@CrossOrigin("*")
public class ObjectifSportifController {

    private final ObjectifSportifService service;

    public ObjectifSportifController(ObjectifSportifService service) {
        this.service = service;
    }

    @PostMapping
    public ObjectifSportif create(@RequestBody ObjectifSportif obj) {
        return service.create(obj);
    }

    @GetMapping
    public List<ObjectifSportif> getAll() {
        return service.getAll();
    }

    @GetMapping("/{id}")
    public ObjectifSportif getById(@PathVariable Long id) {
        return service.getById(id);
    }

    @DeleteMapping("/{id}")
    public void delete(@PathVariable Long id) {
        service.delete(id);
    }
}
