package com.claytonmuhoza.backend.controller;

import com.claytonmuhoza.backend.dto.CommuneSlice;
import com.claytonmuhoza.backend.service.CommuneService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.io.IOException;
import java.util.List;

@RestController
@RequestMapping("/api/v1/communes")
public class CommuneController {
    private final CommuneService communeService;
    public CommuneController(CommuneService communeService) {
        this.communeService = communeService;
    }
    @GetMapping("/{codeInsee}")
    public ResponseEntity<?> findById(@PathVariable("codeInsee") String codeInsee) throws IOException {
        return ResponseEntity.ok(communeService.findByCodeInsee(codeInsee));
    }
    @GetMapping
    public ResponseEntity<?> findAllSlice(@RequestParam(value ="q", defaultValue = "") String searchText,
                                          @RequestParam(value = "page", defaultValue = "0") int page,
                                          @RequestParam(value = "size", defaultValue = "20") int size) {
        return ResponseEntity.ok(communeService.findAllSlice(searchText,page, size));
    }
    @GetMapping("byBbox")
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
