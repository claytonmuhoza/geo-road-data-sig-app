package com.claytonmuhoza.backend.service;

import com.claytonmuhoza.backend.dto.RouteSlice;
import com.claytonmuhoza.backend.dto.RouteStatSlice;
import com.claytonmuhoza.backend.repository.RouteRepository;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class RouteService {
    private final RouteRepository routeRepository;
    public RouteService(RouteRepository routeRepository) {
        this.routeRepository = routeRepository;
    }
    public List<RouteStatSlice> findByCommuneInsee(String codeInsee){
        return routeRepository.findByCommuneCodeInsee(codeInsee, 10, 5000);
    }
}
