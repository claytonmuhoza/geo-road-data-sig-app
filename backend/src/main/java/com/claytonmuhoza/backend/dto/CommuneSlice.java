package com.claytonmuhoza.backend.dto;

import com.fasterxml.jackson.annotation.JsonRawValue;
import com.fasterxml.jackson.databind.JsonNode;
import org.locationtech.jts.geom.Geometry;

public interface CommuneSlice {
    Long getId();
    String getCodeInsee();
    String getNom();
    @JsonRawValue
    String getGeomJson();
}