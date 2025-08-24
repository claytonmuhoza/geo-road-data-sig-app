package com.claytonmuhoza.backend.repository;
import com.claytonmuhoza.backend.dto.CommuneListItem;
import com.claytonmuhoza.backend.model.Commune;
import com.claytonmuhoza.backend.dto.CommuneSlice;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Slice;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface CommuneRepository extends JpaRepository<Commune, Long> {
    @Query(value = """
      SELECT c.id AS id,
             c.code_insee AS codeInsee,
             c.nom AS nom,
             ST_AsGeoJSON(ST_Transform(c.geom, 4326), 6, 1) AS geomJson
      FROM public.commune c
      WHERE c.code_insee = :codeInsee
      """, nativeQuery = true)
    public CommuneSlice findCommuneByCodeInsee(String codeInsee);

    @Query(value = """
    select c.id as Id,
        c.code_insee as CodeInsee,
        c.nom as Nom from public.commune as c where c.nom LIKE %:searchText%  OR c.code_insee Like %:searchText%
    """, nativeQuery = true)
    Slice<CommuneListItem> findAllSlice(String searchText, Pageable pageable);

}
