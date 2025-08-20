package com.claytonmuhoza.backend.controller;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

import java.util.HashMap;
import java.util.Map;

@RestController
@RequestMapping("/api/v1")
public class HealthController {


    private final JdbcTemplate jdbcTemplate;


    public HealthController(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }


    @GetMapping("/health")
    public Map<String, Object> health() {
        Map<String, Object> m = new HashMap<>();
        m.put("status", "UP");
        m.put("service", "geoenergy");
        return m;
    }


    @GetMapping("/db-ping")
    public Map<String, Object> dbPing() {
        Integer one = jdbcTemplate.queryForObject("SELECT 1", Integer.class);
        Map<String, Object> m = new HashMap<>();
        m.put("db", (one != null && one == 1) ? "OK" : "FAIL");
        return m;
    }
}