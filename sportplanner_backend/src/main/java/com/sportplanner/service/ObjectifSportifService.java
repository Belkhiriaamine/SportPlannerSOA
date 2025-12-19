package com.sportplanner.service;

import com.sportplanner.model.ActiviteSportive;
import com.sportplanner.model.ObjectifSportif;
import com.sportplanner.repository.ActiviteSportiveRepository;
import com.sportplanner.repository.ObjectifSportifRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class ObjectifSportifService {

    private final ObjectifSportifRepository repo;
    private final ActiviteSportiveRepository activiteRepo;

    public ObjectifSportifService(ObjectifSportifRepository repo, ActiviteSportiveRepository activiteRepo) {
        this.repo = repo;
        this.activiteRepo = activiteRepo;
    }

    public ObjectifSportif create(ObjectifSportif obj) {
        updateProgression(obj);
        return repo.save(obj);
    }

    public List<ObjectifSportif> getAll() {
        List<ObjectifSportif> all = repo.findAll();
        all.forEach(this::updateProgression);
        return all;
    }

    public ObjectifSportif getById(Long id) {
        ObjectifSportif obj = repo.findById(id).orElse(null);
        if (obj != null) updateProgression(obj);
        return obj;
    }

    public void delete(Long id) {
        repo.deleteById(id);
    }

    //progression
    private void updateProgression(ObjectifSportif obj) {
        List<ActiviteSportive> acts = activiteRepo.findAll();

        double total = 0;

        for (ActiviteSportive a : acts) {
            //L’activité tetzed ken ki tebda benet date debut et fin
            if (!a.getDate().isBefore(obj.getDateDebut()) &&
                    !a.getDate().isAfter(obj.getDateFin())) {

                switch (obj.getType()) {
                    case "duree":
                        total += a.getDureeMinutes();
                        break;
                    case "calories":
                        total += a.getCaloriesBrulees(); // 0 si activité non atteinte
                        break;
                    case "activites":
                        total += 1;
                        break;
                }
            }
        }

        obj.setProgression(total);
        obj.setAtteint(total >= obj.getValeurCible());
    }
}
