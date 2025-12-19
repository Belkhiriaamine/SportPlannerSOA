package com.sportplanner.client;

import org.springframework.stereotype.Component;
import org.springframework.web.client.RestTemplate;

import java.util.Map;

@Component
public class MeteoApiClient {

    private final RestTemplate restTemplate = new RestTemplate();

    //traj3elna latiture w langiture
    public Map<String, Object> searchCity(String city) {
        String url = "https://geocoding-api.open-meteo.com/v1/search?name=" + city + "&count=1";
        return restTemplate.getForObject(url, Map.class);
    }

    //traj3elna temp wel code
    public Map<String, Object> getMeteo(double lat, double lon) {
        String url = "https://api.open-meteo.com/v1/forecast?latitude=" + lat + "&longitude=" + lon +
                "&daily=temperature_2m_max,weathercode&timezone=auto";
        return restTemplate.getForObject(url, Map.class);
    }
}
