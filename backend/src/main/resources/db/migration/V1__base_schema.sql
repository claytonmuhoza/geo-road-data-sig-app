-- SRID cible : 2154 (Lambert-93)
CREATE TABLE IF NOT EXISTS public.commune (
                                              id BIGSERIAL PRIMARY KEY,
                                              code_insee VARCHAR(10) NOT NULL UNIQUE,
    nom VARCHAR(100) NOT NULL,
    geom geometry(MultiPolygon, 2154) NOT NULL,
    valid_from timestamptz NOT NULL DEFAULT now(),
    valid_to timestamptz NULL
    );
CREATE INDEX IF NOT EXISTS idx_commune_geom ON public.commune USING GIST (geom);
CREATE INDEX IF NOT EXISTS idx_commune_insee ON public.commune(code_insee);


CREATE TABLE IF NOT EXISTS public.route (
                                            id BIGSERIAL PRIMARY KEY,
                                            type VARCHAR(50) NOT NULL,
    nom VARCHAR(200),
    geom geometry(MultiLineString, 2154) NOT NULL,
    valid_from timestamptz NOT NULL DEFAULT now(),
    valid_to timestamptz NULL
    );
CREATE INDEX IF NOT EXISTS idx_route_geom ON public.route USING GIST (geom);
CREATE INDEX IF NOT EXISTS idx_route_type ON public.route(type);


CREATE TABLE IF NOT EXISTS public.equipement (
                                                 id BIGSERIAL PRIMARY KEY,
                                                 type VARCHAR(50) NOT NULL,
    nom VARCHAR(200),
    geom geometry(Point, 2154) NOT NULL,
    valid_from timestamptz NOT NULL DEFAULT now(),
    valid_to timestamptz NULL
    );
CREATE INDEX IF NOT EXISTS idx_equipement_geom ON public.equipement USING GIST (geom);
CREATE INDEX IF NOT EXISTS idx_equipement_type ON public.equipement(type);


-- Vues "actives" (filtrent la version courante)
CREATE OR REPLACE VIEW public.commune_active AS
SELECT * FROM public.commune c
WHERE c.valid_from <= now() AND (c.valid_to IS NULL OR c.valid_to > now());


CREATE OR REPLACE VIEW public.route_active AS
SELECT * FROM public.route r
WHERE r.valid_from <= now() AND (r.valid_to IS NULL OR r.valid_to > now());


CREATE OR REPLACE VIEW public.equipement_active AS
SELECT * FROM public.equipement e
WHERE e.valid_from <= now() AND (e.valid_to IS NULL OR e.valid_to > now());