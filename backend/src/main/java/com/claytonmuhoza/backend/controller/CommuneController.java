package com.claytonmuhoza.backend.controller;

import com.claytonmuhoza.backend.dto.CommuneSlice;
import com.claytonmuhoza.backend.service.CommuneService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RestController;

import java.util.List;

@RestController
@RequestMapping("/api/v1/communes")
public class CommuneController {
    private final CommuneService communeService;

    public CommuneController(CommuneService communeService) {
        this.communeService = communeService;
    }

    @GetMapping
    public ResponseEntity<?> communesByBoundingBox(@RequestParam("bbox") String bbox,
                                            @RequestParam(value = "limit", defaultValue = "500") int limit) {
        try {
            List<CommuneSlice> fc = communeService.findByBoundingBox(bbox, limit);
            return ResponseEntity.ok(fc);
        } catch (IllegalArgumentException ex) {
            return ResponseEntity.badRequest().body(java.util.Map.of("error", ex.getMessage()));
        }
    }
}
