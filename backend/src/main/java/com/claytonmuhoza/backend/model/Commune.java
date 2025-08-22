package com.claytonmuhoza.backend.model;

import jakarta.persistence.*;
import org.locationtech.jts.geom.Geometry;

@Entity
public class Commune {
     @Id
     @GeneratedValue(strategy = GenerationType.IDENTITY)
     private Long id;
     @Column(name = "code_insee", nullable = false, unique = true, length = 10)
     private String codeInsee;
     @Column(name = "nom", nullable = false, length = 100)
    private String nom;
     @Column(name = "geom", columnDefinition = "geometry(MultiPolygon,2154)")
    private Geometry geom;


     public Long getId() {
         return id;
     }

     public void setId(Long id) {
         this.id = id;
     }

     public String getCodeInsee() {
         return codeInsee;
     }

     public void setCodeInsee(String codeInsee) {
         this.codeInsee = codeInsee;
     }

     public String getNom() {
         return nom;
     }

     public void setNom(String name) {
         this.nom = name;
     }

     public Geometry getGeom() {
         return geom;
     }

     public void setGeom(Geometry geometry) {
         this.geom = geometry;
     }
 }
