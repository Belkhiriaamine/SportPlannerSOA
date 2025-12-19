package com.sportplanner.controller;

import com.sportplanner.dto.StatsGlobalDTO;
import com.sportplanner.service.StatsService;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/stats")
@CrossOrigin("*")
public class StatsController {

    private final StatsService statsService;

    public StatsController(StatsService statsService) {
        this.statsService = statsService;
    }

    @GetMapping("/global")
    public StatsGlobalDTO getStatsGlobal() {
        return statsService.getStatsGlobal();
    }
}
