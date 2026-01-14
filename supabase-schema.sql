-- Create phones table in Supabase
CREATE TABLE IF NOT EXISTS phones (
  id TEXT PRIMARY KEY,
  name TEXT NOT NULL,
  brand TEXT NOT NULL,
  price INTEGER NOT NULL,
  currency TEXT NOT NULL DEFAULT 'INR',
  image TEXT,
  display TEXT,
  processor TEXT,
  ram TEXT,
  storage TEXT,
  rear_camera TEXT,
  front_camera TEXT,
  camera_features TEXT[],
  battery TEXT,
  charging TEXT,
  os TEXT,
  weight TEXT,
  dimensions TEXT,
  colors TEXT[],
  features TEXT[],
  rating DECIMAL(2,1) NOT NULL,
  reviews INTEGER NOT NULL,
  availability TEXT NOT NULL,
  launch_date TEXT,
  category TEXT NOT NULL CHECK (category IN ('budget', 'mid-range', 'flagship', 'gaming', 'camera-focused')),
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_phones_brand ON phones(brand);
CREATE INDEX IF NOT EXISTS idx_phones_price ON phones(price);
CREATE INDEX IF NOT EXISTS idx_phones_rating ON phones(rating);
CREATE INDEX IF NOT EXISTS idx_phones_category ON phones(category);
CREATE INDEX IF NOT EXISTS idx_phones_name ON phones(name);

-- Create a function to update the updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

-- Create trigger to automatically update updated_at
CREATE TRIGGER update_phones_updated_at 
    BEFORE UPDATE ON phones 
    FOR EACH ROW 
    EXECUTE FUNCTION update_updated_at_column();

-- Enable Row Level Security (RLS)
ALTER TABLE phones ENABLE ROW LEVEL SECURITY;

-- Create policy to allow public read access
CREATE POLICY "Allow public read access" ON phones
    FOR SELECT USING (true);

-- Create policy to allow authenticated users to insert/update/delete
CREATE POLICY "Allow authenticated users to modify" ON phones
    FOR ALL USING (auth.role() = 'authenticated');

-- Grant necessary permissions
GRANT SELECT ON phones TO anon;
GRANT ALL ON phones TO authenticated;
GRANT ALL ON phones TO service_role;
