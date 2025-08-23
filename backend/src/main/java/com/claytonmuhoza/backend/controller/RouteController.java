package com.claytonmuhoza.backend.controller;

import com.claytonmuhoza.backend.service.RouteService;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import java.io.IOException;

@RestController
@RequestMapping("/api/v1/routes")
public class RouteController {
    private final RouteService routeService;
    public RouteController(RouteService routeService) {
        this.routeService = routeService;
    }
    @GetMapping("/{codeInsee}/stat")
    public ResponseEntity<?> findByCommuneCodeInSee(@PathVariable("codeInsee") String codeInsee) throws IOException {
        return ResponseEntity.ok(routeService.findByCommuneInsee(codeInsee));
    }
}
