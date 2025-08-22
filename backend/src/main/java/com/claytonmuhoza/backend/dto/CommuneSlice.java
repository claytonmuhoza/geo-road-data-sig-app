package com.claytonmuhoza.backend.dto;

import org.locationtech.jts.geom.Geometry;

public interface CommuneSlice {
    Long getId();
    String getCodeInsee();
    String getNom();
    String getGeomJson();
}