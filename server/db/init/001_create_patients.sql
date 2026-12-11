CREATE TABLE patients (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    email TEXT,
    phone TEXT,
    birth_date DATE,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

INSERT INTO patients (id, first_name, last_name, email, phone)
VALUES (
    '00000000-0000-4000-8000-000000000001',
    'Juan',
    'Perez',
    'juan.perez@example.test',
    '555-0100'
)
ON CONFLICT (id) DO NOTHING;