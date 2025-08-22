package com.claytonmuhoza.backend.repository;

import com.claytonmuhoza.backend.dto.RouteSlice;
import com.claytonmuhoza.backend.model.Route;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface RouteRepository extends JpaRepository<Route, Long> {
    @Query(value = """
        SELECT r.id AS id,
        r.type AS type,
        r.nom AS nom,
        ST_AsGeoJSON(
        CASE WHEN :tolerance > 0
        THEN ST_SimplifyPreserveTopology(r.geom, :tolerance)
        ELSE r.geom
        END, 6
        ) AS geomJson
        FROM public.route r
        JOIN public.commune c ON r.geom && c.geom AND ST_Intersects(r.geom, c.geom)
        WHERE c.code_insee = :codeInsee
        ORDER BY r.type, COALESCE(r.nom,'')
        LIMIT :limit
        """, nativeQuery = true)
    List<RouteSlice> findByCommuneCodeInsee(@Param("codeInsee") String codeInsee, @Param("tolerance") double tolerance, @Param("limit") int limit);
}
