-- Fix Row Level Security policies for LIVINTINFRA database
-- Run this in your Supabase SQL Editor

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Anyone can submit consultations" ON consultations;
DROP POLICY IF EXISTS "Anyone can submit contacts" ON contacts;

-- Create new policies that allow public inserts
CREATE POLICY "Enable insert for all users" ON consultations
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Enable insert for all users" ON contacts
    FOR INSERT WITH CHECK (true);

-- Allow reading own consultations (optional)
CREATE POLICY "Users can view all consultations" ON consultations
    FOR SELECT USING (true);

CREATE POLICY "Users can view all contacts" ON contacts
    FOR SELECT USING (true);

-- Verify policies are working
SELECT schemaname, tablename, policyname, permissive, roles, cmd, qual 
FROM pg_policies 
WHERE tablename IN ('consultations', 'contacts');