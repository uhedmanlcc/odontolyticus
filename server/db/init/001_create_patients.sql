CREATE TABLE patients (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    first_name TEXT NOT NULL,
    last_name TEXT NOT NULL,
    document_type TEXT CHECK (document_type IN ('dni', 'passport', 'lc', 'le', 'other')),
    document_number TEXT,
    birth_date DATE,
    birth_place TEXT,
    nationality TEXT,
    email TEXT,
    phone TEXT,
    address TEXT,
    locality TEXT,
    province TEXT,
    country TEXT,
    postal_code TEXT,
    marital_status TEXT CHECK (
        marital_status IN ('single', 'married', 'divorced', 'separated', 'widowed', 'civil_union', 'other')
    ),
    occupation TEXT,
    health_insurance TEXT,
    health_insurance_number TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    deleted_at TIMESTAMPTZ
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