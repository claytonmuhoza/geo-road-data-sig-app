package com.claytonmuhoza.backend.dto;

import com.fasterxml.jackson.databind.JsonNode;

public record CommuneDto(
    Long id,
    String codeInsee,
    String nom,
    JsonNode geomJson){

}
