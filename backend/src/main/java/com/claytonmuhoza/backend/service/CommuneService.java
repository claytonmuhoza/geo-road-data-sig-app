package com.claytonmuhoza.backend.service;

import com.claytonmuhoza.backend.dto.CommuneListItem;
import com.claytonmuhoza.backend.dto.CommuneSlice;
import com.claytonmuhoza.backend.model.Commune;
import com.claytonmuhoza.backend.repository.CommuneRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Slice;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;

import java.util.List;

@Service
public class CommuneService {
    private final CommuneRepository communeRepository;
    public CommuneService(CommuneRepository communeRepository) {
        this.communeRepository = communeRepository;
    }
    public CommuneSlice findByCodeInsee(String codeInsee) {
        return communeRepository.findCommuneByCodeInsee(codeInsee);
    }
    public Slice<CommuneListItem> findAllSlice(String searchText, int page, int size)
    {
        page = Math.max(0, page);
        size = Math.max(10, Math.min(size, 200));
        return communeRepository.findAllSlice(searchText,PageRequest.of(page, size, Sort.by("nom")));
    }
    public List<CommuneSlice> findByBoundingBox(String bbox, int limit) {
        double[] boundingBoxCoordinate = parseBbox(bbox);
        return communeRepository.findWithinBoundingBox(
                boundingBoxCoordinate[0],
                boundingBoxCoordinate[1],
                boundingBoxCoordinate[2],
                boundingBoxCoordinate[3],
                Math.max(1, Math.min(limit, 2000)));
    }
    private double[] parseBbox(String bbox) throws IllegalArgumentException {
        if (bbox == null) throw new IllegalArgumentException("bbox manquante");
        String[] p = bbox.split(",");
        if (p.length != 4) throw new IllegalArgumentException("bbox invalide, attendu minx,miny,maxx,maxy");
        double minx = Double.parseDouble(p[0]);
        double miny = Double.parseDouble(p[1]);
        double maxx = Double.parseDouble(p[2]);
        double maxy = Double.parseDouble(p[3]);
        if (minx >= maxx || miny >= maxy) throw new IllegalArgumentException("bbox incohérente");
        return new double[]{minx,miny,maxx,maxy};
    }
}
