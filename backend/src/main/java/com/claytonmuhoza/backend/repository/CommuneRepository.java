package com.claytonmuhoza.backend.repository;
import com.claytonmuhoza.backend.model.Commune;
import com.claytonmuhoza.backend.dto.CommuneSlice;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface CommuneRepository extends JpaRepository<Commune, Long> {

    @Query(value = """
                select * from (SELECT c.id as id,
                c.code_insee as codeInsee,
                c.nom as nom,
                ST_AsGeoJSON(ST_Transform(c.geom, 4326), 6, 1) as geomJson
                FROM public.commune c
                WHERE ST_Intersects(c.geom, ST_MakeEnvelope(:minx, :miny, :maxx, :maxy, 2154))) c2
                LIMIT :limit
    """, nativeQuery = true)
    List<CommuneSlice> findWithinBoundingBox(@Param("minx") double minx,
                                      @Param("miny") double miny,
                                      @Param("maxx") double maxx,
                                      @Param("maxy") double maxy,
                                      @Param("limit") int limit);
}
