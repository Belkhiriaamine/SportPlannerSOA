package com.sportplanner.dto;

public class StatsGlobalDTO {

    private long totalActivities;
    private int totalDuration;
    private double totalCalories;
    private double averageTemperature;
    private String mostCommonWeather;

    public StatsGlobalDTO(long totalActivities, int totalDuration, double totalCalories,
                          double averageTemperature, String mostCommonWeather) {

        this.totalActivities = totalActivities;
        this.totalDuration = totalDuration;
        this.totalCalories = totalCalories;
        this.averageTemperature = averageTemperature;
        this.mostCommonWeather = mostCommonWeather;
    }

    public long getTotalActivities() { return totalActivities; }
    public int getTotalDuration() { return totalDuration; }
    public double getTotalCalories() { return totalCalories; }
    public double getAverageTemperature() { return averageTemperature; }
    public String getMostCommonWeather() { return mostCommonWeather; }
}
