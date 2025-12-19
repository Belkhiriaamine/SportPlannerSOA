package com.sportplanner.model;

import jakarta.persistence.*;
import java.time.LocalDate;

@Entity
public class ObjectifSportif {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;

    // "duree" | "calories" | "activites"
    private String type;
    private double valeurCible;
    private LocalDate dateDebut;
    private LocalDate dateFin;

    private double progression;
    private boolean atteint;

    public ObjectifSportif() {}

    public Long getId() { return id; }
    public void setId(Long id) { this.id = id; }

    public String getType() { return type; }
    public void setType(String type) { this.type = type; }

    public double getValeurCible() { return valeurCible; }
    public void setValeurCible(double valeurCible) { this.valeurCible = valeurCible; }

    public LocalDate getDateDebut() { return dateDebut; }
    public void setDateDebut(LocalDate dateDebut) { this.dateDebut = dateDebut; }

    public LocalDate getDateFin() { return dateFin; }
    public void setDateFin(LocalDate dateFin) { this.dateFin = dateFin; }

    public double getProgression() { return progression; }
    public void setProgression(double progression) { this.progression = progression; }

    public boolean isAtteint() { return atteint; }
    public void setAtteint(boolean atteint) { this.atteint = atteint; }
}
