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

}
