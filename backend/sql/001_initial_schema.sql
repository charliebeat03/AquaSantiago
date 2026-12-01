-- AquaSantiago - esquema relacional inicial PostgreSQL
-- Este archivo define la estructura propuesta. No contiene datos reales.
-- Ejecutar únicamente en una base de datos de desarrollo o pruebas.

BEGIN;

CREATE TABLE IF NOT EXISTS zones (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    name VARCHAR(120) NOT NULL,
    zone_code VARCHAR(40) UNIQUE,
    district VARCHAR(120),
    description TEXT,
    is_active BOOLEAN NOT NULL DEFAULT TRUE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS schedules (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    zone_id BIGINT NOT NULL REFERENCES zones(id) ON DELETE RESTRICT,
    planned_start TIMESTAMPTZ,
    planned_end TIMESTAMPTZ,
    status VARCHAR(20) NOT NULL DEFAULT 'pending'
        CHECK (status IN ('confirmed', 'estimated', 'pending', 'cancelled')),
    source_name VARCHAR(200),
    source_reference TEXT,
    verified_at TIMESTAMPTZ,
    published_at TIMESTAMPTZ,
    notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CHECK (planned_end IS NULL OR planned_start IS NULL OR planned_end > planned_start)
);

CREATE TABLE IF NOT EXISTS incidents (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    zone_id BIGINT NOT NULL REFERENCES zones(id) ON DELETE RESTRICT,
    title VARCHAR(180) NOT NULL,
    description TEXT NOT NULL,
    category VARCHAR(40) NOT NULL DEFAULT 'other'
        CHECK (category IN ('pipe_break', 'pumping', 'energy', 'maintenance', 'availability', 'other')),
    status VARCHAR(24) NOT NULL DEFAULT 'pending'
        CHECK (status IN ('pending', 'confirmed', 'in_progress', 'resolved', 'cancelled')),
    certainty VARCHAR(20) NOT NULL DEFAULT 'unverified'
        CHECK (certainty IN ('unverified', 'provisional', 'verified')),
    started_at TIMESTAMPTZ,
    estimated_resolution_at TIMESTAMPTZ,
    resolved_at TIMESTAMPTZ,
    source_name VARCHAR(200),
    source_reference TEXT,
    verified_at TIMESTAMPTZ,
    published_at TIMESTAMPTZ,
    created_by VARCHAR(160),
    updated_by VARCHAR(160),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CHECK (estimated_resolution_at IS NULL OR started_at IS NULL OR estimated_resolution_at >= started_at),
    CHECK (resolved_at IS NULL OR started_at IS NULL OR resolved_at >= started_at)
);

CREATE TABLE IF NOT EXISTS incident_updates (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    incident_id BIGINT NOT NULL REFERENCES incidents(id) ON DELETE CASCADE,
    message TEXT NOT NULL,
    status VARCHAR(24) NOT NULL
        CHECK (status IN ('pending', 'confirmed', 'in_progress', 'resolved', 'cancelled')),
    certainty VARCHAR(20) NOT NULL DEFAULT 'unverified'
        CHECK (certainty IN ('unverified', 'provisional', 'verified')),
    source_name VARCHAR(200),
    source_reference TEXT,
    author_id VARCHAR(160),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE TABLE IF NOT EXISTS notices (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    zone_id BIGINT REFERENCES zones(id) ON DELETE RESTRICT,
    title VARCHAR(180) NOT NULL,
    body TEXT NOT NULL,
    severity VARCHAR(16) NOT NULL DEFAULT 'info'
        CHECK (severity IN ('info', 'warning', 'urgent')),
    status VARCHAR(16) NOT NULL DEFAULT 'draft'
        CHECK (status IN ('draft', 'published', 'archived')),
    certainty VARCHAR(20) NOT NULL DEFAULT 'unverified'
        CHECK (certainty IN ('unverified', 'provisional', 'verified')),
    source_name VARCHAR(200),
    source_reference TEXT,
    verified_at TIMESTAMPTZ,
    published_at TIMESTAMPTZ,
    expires_at TIMESTAMPTZ,
    created_by VARCHAR(160),
    updated_by VARCHAR(160),
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CHECK (expires_at IS NULL OR published_at IS NULL OR expires_at > published_at)
);

CREATE TABLE IF NOT EXISTS citizen_reports (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    zone_id BIGINT NOT NULL REFERENCES zones(id) ON DELETE RESTRICT,
    category VARCHAR(40) NOT NULL DEFAULT 'other'
        CHECK (category IN ('no_supply', 'low_pressure', 'leak', 'water_quality', 'other')),
    description TEXT NOT NULL,
    contact_name VARCHAR(120),
    contact_method VARCHAR(180),
    status VARCHAR(20) NOT NULL DEFAULT 'submitted'
        CHECK (status IN ('submitted', 'under_review', 'accepted', 'rejected', 'closed')),
    reviewed_by VARCHAR(160),
    reviewed_at TIMESTAMPTZ,
    review_note TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    CHECK (length(trim(description)) >= 10)
);

CREATE TABLE IF NOT EXISTS audit_log (
    id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
    actor_id VARCHAR(160) NOT NULL,
    action VARCHAR(80) NOT NULL,
    entity_type VARCHAR(60) NOT NULL,
    entity_id BIGINT,
    change_summary JSONB NOT NULL DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_schedules_zone_start
    ON schedules(zone_id, planned_start DESC);
CREATE INDEX IF NOT EXISTS idx_incidents_zone_status
    ON incidents(zone_id, status, updated_at DESC);
CREATE INDEX IF NOT EXISTS idx_notices_status_published
    ON notices(status, published_at DESC);
CREATE INDEX IF NOT EXISTS idx_reports_status_created
    ON citizen_reports(status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_audit_entity
    ON audit_log(entity_type, entity_id, created_at DESC);

-- Trigger helper: maintain updated_at consistently.
CREATE OR REPLACE FUNCTION set_updated_at()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_zones_updated_at ON zones;
CREATE TRIGGER trg_zones_updated_at
BEFORE UPDATE ON zones
FOR EACH ROW EXECUTE FUNCTION set_updated_at();

DROP TRIGGER IF EXISTS trg_schedules_updated_at ON schedules;
CREATE TRIGGER trg_schedules_updated_at
BEFORE UPDATE ON schedules
FOR EACH ROW EXECUTE FUNCTION set_updated_at();

DROP TRIGGER IF EXISTS trg_incidents_updated_at ON incidents;
CREATE TRIGGER trg_incidents_updated_at
BEFORE UPDATE ON incidents
FOR EACH ROW EXECUTE FUNCTION set_updated_at();

DROP TRIGGER IF EXISTS trg_notices_updated_at ON notices;
CREATE TRIGGER trg_notices_updated_at
BEFORE UPDATE ON notices
FOR EACH ROW EXECUTE FUNCTION set_updated_at();

COMMIT;

-- Notas importantes:
-- 1. La autenticación y los permisos se implementarán en el backend, no solo con esta BD.
-- 2. citizen_reports puede contener datos personales; nunca exponerlos en endpoints públicos.
-- 3. No se incluyen usuarios/contraseñas ni datos de prueba.
-- 4. El registro audit_log debe escribirse desde operaciones administrativas del backend.
-- 5. Para mostrar datos reales se necesita una fuente autorizada y un proceso de verificación.
