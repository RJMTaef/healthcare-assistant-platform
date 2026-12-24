-- Portfolio demo setup. Run only against a new demo database, never real patient data.
BEGIN;
-- Create users table
CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    email VARCHAR(255) UNIQUE NOT NULL,
    password_hash VARCHAR(255) NOT NULL,
    role VARCHAR(20) NOT NULL CHECK (role IN ('patient', 'doctor', 'admin')),
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    specialization VARCHAR(100),
    phone_number VARCHAR(20),
    date_of_birth DATE,
    gender VARCHAR(20),
    address TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create index on email for faster lookups
CREATE INDEX IF NOT EXISTS users_email_idx ON users(email);

-- Create function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = CURRENT_TIMESTAMP;
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Drop trigger if exists, then create it
DROP TRIGGER IF EXISTS update_users_updated_at ON users;
CREATE TRIGGER update_users_updated_at
    BEFORE UPDATE ON users
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column(); 

-- Create appointments table
CREATE TABLE IF NOT EXISTS appointments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    patient_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    doctor_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    date TIMESTAMP WITH TIME ZONE NOT NULL,
    reason TEXT NOT NULL,
    status VARCHAR(20) NOT NULL CHECK (status IN ('scheduled', 'pending', 'cancelled', 'completed')),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

-- Create trigger to update updated_at automatically
DROP TRIGGER IF EXISTS update_appointments_updated_at ON appointments;
CREATE TRIGGER update_appointments_updated_at
    BEFORE UPDATE ON appointments
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column(); 

-- Create notifications table
CREATE TABLE IF NOT EXISTS notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    type VARCHAR(50) NOT NULL,
    message TEXT NOT NULL,
    is_read BOOLEAN DEFAULT FALSE,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
); 

-- Add specialization column to users table if it doesn't exist
DO $$ 
BEGIN
    IF NOT EXISTS (
        SELECT 1 FROM information_schema.columns 
        WHERE table_name = 'users' AND column_name = 'specialization'
    ) THEN
        ALTER TABLE users ADD COLUMN specialization VARCHAR(100);
    END IF;
END $$; 
CREATE EXTENSION IF NOT EXISTS pgcrypto WITH SCHEMA extensions;
SET LOCAL search_path = public, extensions, pg_catalog;

ALTER TABLE public.users ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.appointments ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
REVOKE ALL ON TABLE public.users, public.appointments, public.notifications FROM anon, authenticated;

-- These are intentionally public, fictional demo credentials. Never reuse the password elsewhere.
INSERT INTO public.users (email, password_hash, role, first_name, last_name, specialization)
VALUES
  ('demo.patient@example.invalid', crypt('DemoPortfolio2026!', gen_salt('bf', 10)), 'patient', 'Alex', 'Demo', NULL),
  ('demo.doctor@example.invalid', crypt('DemoPortfolio2026!', gen_salt('bf', 10)), 'doctor', 'Morgan', 'Demo', 'General Practice')
ON CONFLICT (email) DO NOTHING;

INSERT INTO public.appointments (patient_id, doctor_id, date, reason, status)
SELECT p.id, d.id, CURRENT_TIMESTAMP + interval '2 days', 'Fictional demo appointment', 'scheduled'
FROM public.users p CROSS JOIN public.users d
WHERE p.email = 'demo.patient@example.invalid' AND d.email = 'demo.doctor@example.invalid'
AND NOT EXISTS (SELECT 1 FROM public.appointments a WHERE a.patient_id = p.id AND a.reason = 'Fictional demo appointment');

INSERT INTO public.notifications (user_id, type, message)
SELECT id, 'appointment', 'Welcome to the fictional healthcare portfolio demo.'
FROM public.users u
WHERE email IN ('demo.patient@example.invalid', 'demo.doctor@example.invalid')
AND NOT EXISTS (SELECT 1 FROM public.notifications n WHERE n.user_id = u.id AND n.message = 'Welcome to the fictional healthcare portfolio demo.');
COMMIT;
