-- Quotes table for storing quote requests
CREATE TABLE IF NOT EXISTS quotes (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name VARCHAR(100) NOT NULL,
    email VARCHAR(255) NOT NULL,
    phone VARCHAR(15) NOT NULL,
    location VARCHAR(200) NOT NULL,
    project_type VARCHAR(50) NOT NULL, -- kitchen, bedroom, living-room, office, full-home, renovation
    budget VARCHAR(50) NOT NULL, -- under-50k, 50k-100k, 100k-200k, 200k-500k, above-500k
    area INTEGER NOT NULL, -- Square feet
    timeline VARCHAR(50) NOT NULL, -- immediate, 1-month, 2-3-months, 3-6-months, flexible
    description TEXT, -- Project description
    requirements TEXT[], -- Array of requirements
    status VARCHAR(20) DEFAULT 'pending', -- pending, quoted, accepted, rejected, completed
    quote_amount DECIMAL(12,2), -- Actual quote amount when provided
    quote_details JSONB, -- Detailed breakdown of quote
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create index for better query performance
CREATE INDEX IF NOT EXISTS idx_quotes_email ON quotes(email);
CREATE INDEX IF NOT EXISTS idx_quotes_status ON quotes(status);
CREATE INDEX IF NOT EXISTS idx_quotes_created_at ON quotes(created_at);

-- Add RLS (Row Level Security) if needed
-- ALTER TABLE quotes ENABLE ROW LEVEL SECURITY;