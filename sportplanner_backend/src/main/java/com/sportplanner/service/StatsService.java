package com.sportplanner.service;

import com.sportplanner.dto.StatsGlobalDTO;
import com.sportplanner.model.ActiviteSportive;
import com.sportplanner.repository.ActiviteSportiveRepository;
import org.springframework.stereotype.Service;

import java.util.*;
import java.util.stream.Collectors;

@Service
public class StatsService {

    private final ActiviteSportiveRepository repo;

    public StatsService(ActiviteSportiveRepository repo) {
        this.repo = repo;
    }

    public StatsGlobalDTO getStatsGlobal() {

        List<ActiviteSportive> all = repo.findAll();

        long totalActivites = all.size();
        int totalDuree = all.stream().mapToInt(ActiviteSportive::getDureeMinutes).sum();
        double totalCalories = all.stream()
                .mapToDouble(ActiviteSportive::getCaloriesBrulees)
                .sum();

        double averageTemp = all.stream()
                .filter(a -> a.getTemperature() != null)
                .mapToDouble(ActiviteSportive::getTemperature)
                .average()
                .orElse(0);

        String mostCommonWeather = all.stream()
                .map(ActiviteSportive::getConditions)
                .filter(Objects::nonNull)
                .collect(Collectors.groupingBy(w -> w, Collectors.counting()))
                .entrySet().stream()
                .max(Map.Entry.comparingByValue())
                .map(Map.Entry::getKey)
                .orElse("Aucune donnée");

        return new StatsGlobalDTO(
                totalActivites,
                totalDuree,
                totalCalories,
                averageTemp,
                mostCommonWeather
        );
    }
}
