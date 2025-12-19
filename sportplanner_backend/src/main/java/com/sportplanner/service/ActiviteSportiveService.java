package com.sportplanner.service;

import com.sportplanner.client.MeteoApiClient;
import com.sportplanner.model.ActiviteSportive;
import com.sportplanner.repository.ActiviteSportiveRepository;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Map;

@Service
public class ActiviteSportiveService {

    private final ActiviteSportiveRepository repo;
    private final MeteoApiClient meteoApi;

    //ne7sbou bihom les calories
    private final Map<String, Double> MET = Map.of(
            "running", 9.8,
            "walking", 3.5,
            "cycling", 8.0,
            "swimming", 6.0,
            "fitness", 7.0
    );

    public ActiviteSportiveService(ActiviteSportiveRepository repo, MeteoApiClient meteoApi) {
        this.repo = repo;
        this.meteoApi = meteoApi;
    }

    public ActiviteSportive create(ActiviteSportive act) {

        //appel meteo
        if (act.getVille() != null && !act.getVille().isEmpty()) {
            //traja3 latitude + longitude
            Map<String, Object> geo = meteoApi.searchCity(act.getVille());
            if (geo != null && geo.get("results") != null) {
                List<Map<String, Object>> results = (List<Map<String, Object>>) geo.get("results");
                if (!results.isEmpty()) {
                    double lat = (double) results.get(0).get("latitude");
                    double lon = (double) results.get(0).get("longitude");

                    //traja3 temp + code
                    Map<String, Object> meteo = meteoApi.getMeteo(lat, lon);
                    if (meteo != null && meteo.get("daily") != null) {
                        Map<String, Object> daily = (Map<String, Object>) meteo.get("daily");

                        List<Double> tempList = (List<Double>) daily.get("temperature_2m_max");
                        List<Integer> weatherList = (List<Integer>) daily.get("weathercode");

                        if (!tempList.isEmpty()) act.setTemperature(tempList.get(0));
                        if (!weatherList.isEmpty()) {
                            int code = weatherList.get(0);
                            String condi = convertWeatherCode(code);
                            act.setConditions(condi);
                            act.setConseilMeteo(generateAdvice(condi));
                        }
                    }
                }
            }
        }

        //formule calories
        double met = MET.getOrDefault(
                act.getType() != null ? act.getType().toLowerCase() : "",
                5.0
        );

        double dureeHeures = act.getDureeMinutes() / 60.0;
        double poids = act.getPoids();
        double calories = met * poids * dureeHeures;

        //calories seulement si l'objectif atteint
        if (act.isAtteinte()) {
            act.setCaloriesBrulees(calories);
        } else {
            act.setCaloriesBrulees(0);
        }

        return repo.save(act);
    }

    public List<ActiviteSportive> getAll() {
        return repo.findAll();
    }

    public ActiviteSportive getById(Long id) {
        return repo.findById(id).orElse(null);
    }

    public void delete(Long id) {
        repo.deleteById(id);
    }

    //convertit le code météo
    private String convertWeatherCode(int code) {
        return switch (code) {
            case 0 -> "Ensoleillé";
            case 1, 2 -> "Partiellement nuageux";
            case 3 -> "Nuageux";
            case 45, 48 -> "Brouillard";
            case 51, 53, 55 -> "Bruine";
            case 61, 63, 65 -> "Pluie";
            default -> "Inconnu";
        };
    }

    private String generateAdvice(String cond) {
        return switch (cond) {
            case "Ensoleillé" -> "Excellent moment pour faire du sport ☀️";
            case "Partiellement nuageux" -> "Bonnes conditions, profitez !";
            case "Pluie" -> "Pas recommandé sous la pluie 🌧️";
            case "Brouillard" -> "Attention, visibilité réduite 🌫️";
            default -> "Faites attention aux conditions.";
        };
    }

    public ActiviteSportive toggleAtteinte(Long id) {
        ActiviteSportive act = repo.findById(id).orElse(null);
        if (act == null) return null;
        act.setAtteinte(!act.isAtteinte());

        // Recalcul calories
        double met = MET.getOrDefault(act.getType(), 5.0);
        double calories = met * act.getPoids() * (act.getDureeMinutes() / 60.0);

        if (act.isAtteinte()) {
            act.setCaloriesBrulees(calories);
        } else {
            act.setCaloriesBrulees(0);
        }

        return repo.save(act);
    }

}
