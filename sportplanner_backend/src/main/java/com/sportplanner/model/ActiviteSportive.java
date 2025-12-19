package com.sportplanner.model;

import jakarta.persistence.*;
import java.time.LocalDate;
import java.time.LocalDateTime;

@Entity
public class ActiviteSportive {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    private String type;          // running, walking, cycling...
    private LocalDate date;
    private int dureeMinutes;
    private String ville;

    private double poids;         // en kg
    private double caloriesBrulees;

    private boolean atteinte;

    // Données météo
    private Double temperature;
    private String conditions;
    private String conseilMeteo;

    private LocalDateTime dateCreation = LocalDateTime.now();

    public ActiviteSportive() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }

    public LocalDate getDate() { return date; }
    public void setDate(LocalDate date) { this.date = date; }

    public int getDureeMinutes() { return dureeMinutes; }
    public void setDureeMinutes(int dureeMinutes) { this.dureeMinutes = dureeMinutes; }

    public String getVille() { return ville; }
    public void setVille(String ville) { this.ville = ville; }

    public double getPoids() { return poids; }
    public void setPoids(double poids) { this.poids = poids; }

    public double getCaloriesBrulees() { return caloriesBrulees; }
    public void setCaloriesBrulees(double caloriesBrulees) { this.caloriesBrulees = caloriesBrulees; }

    public boolean isAtteinte() { return atteinte; }
    public void setAtteinte(boolean atteinte) { this.atteinte = atteinte; }

    public Double getTemperature() { return temperature; }
    public void setTemperature(Double temperature) { this.temperature = temperature; }

    public String getConditions() { return conditions; }
    public void setConditions(String conditions) { this.conditions = conditions; }

    public String getConseilMeteo() { return conseilMeteo; }
    public void setConseilMeteo(String conseilMeteo) { this.conseilMeteo = conseilMeteo; }

    public LocalDateTime getDateCreation() { return dateCreation; }
    public void setDateCreation(LocalDateTime dateCreation) { this.dateCreation = dateCreation; }
}
