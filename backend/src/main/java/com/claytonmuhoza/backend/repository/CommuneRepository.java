package com.claytonmuhoza.backend.repository;
import com.claytonmuhoza.backend.dto.CommuneListItem;
import com.claytonmuhoza.backend.model.Commune;
import com.claytonmuhoza.backend.dto.CommuneSlice;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Slice;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.stereotype.Repository;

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
    CommuneSlice findByCodeInsee(String codeInsee);

    @Query(value = """
    select c.id as Id,
        c.code_insee as CodeInsee,
        c.nom as Nom from public.commune as c where LOWER(c.nom) LIKE %:searchText%
            OR LOWER(c.code_insee) Like %:searchText%
    """, nativeQuery = true)
    Slice<CommuneListItem> findAllSlice(String searchText, Pageable pageable);

}
