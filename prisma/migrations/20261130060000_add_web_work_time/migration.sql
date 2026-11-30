BEGIN;

CREATE SCHEMA IF NOT EXISTS web_ops;

CREATE TABLE IF NOT EXISTS web_ops.registro_tiempo (
    id uuid PRIMARY KEY,
    fecha date NOT NULL,
    tipo text NOT NULL CHECK (tipo IN ('programacion', 'diseno')),
    tarea text NOT NULL CHECK (char_length(btrim(tarea)) BETWEEN 1 AND 180),
    responsable text NOT NULL CHECK (char_length(btrim(responsable)) BETWEEN 1 AND 80),
    minutos integer NOT NULL CHECK (minutos BETWEEN 1 AND 1440),
    enlace text CHECK (enlace IS NULL OR (enlace LIKE 'https://%' AND char_length(enlace) <= 500)),
    registrado_en timestamptz NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS registro_tiempo_fecha_idx ON web_ops.registro_tiempo (fecha DESC, registrado_en DESC);

REVOKE ALL ON web_ops.registro_tiempo FROM PUBLIC;

COMMIT;
