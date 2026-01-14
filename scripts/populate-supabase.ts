import { createClient } from '@supabase/supabase-js';
import { phones } from '../src/data/phones';
import { config } from 'dotenv';
import { resolve } from 'path';

// Load environment variables from .env.local
config({ path: resolve(process.cwd(), '.env.local') });

// Supabase configuration
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL || '';
const supabaseKey = process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || '';

console.log('Environment variables loaded:');
console.log('NEXT_PUBLIC_SUPABASE_URL:', supabaseUrl ? '✅ Set' : '❌ Missing');
console.log('SUPABASE_SERVICE_ROLE_KEY:', process.env.SUPABASE_SERVICE_ROLE_KEY ? '✅ Set' : '❌ Missing');
console.log('NEXT_PUBLIC_SUPABASE_ANON_KEY:', process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? '✅ Set' : '❌ Missing');

if (!supabaseUrl || !supabaseKey) {
  console.error('Missing Supabase configuration. Please set NEXT_PUBLIC_SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY');
  process.exit(1);
}

const supabase = createClient(supabaseUrl, supabaseKey);

async function populateSupabase() {
  console.log('Starting to populate Supabase with phone data...');

  try {
    // First, clear existing data
    console.log('Clearing existing phone data...');
    const { error: deleteError } = await supabase
      .from('phones')
      .delete()
      .neq('id', 'dummy'); // Delete all records

    if (deleteError) {
      console.error('Error clearing existing data:', deleteError);
    } else {
      console.log('Existing data cleared successfully');
    }

    // Convert phones data to Supabase format
    const phoneRows = phones.map(phone => ({
      id: phone.id,
      name: phone.name,
      brand: phone.brand,
      price: phone.price,
      currency: phone.currency,
      image: phone.image,
      display: phone.specs.display,
      processor: phone.specs.processor,
      ram: phone.specs.ram,
      storage: phone.specs.storage,
      rear_camera: phone.specs.camera.rear,
      front_camera: phone.specs.camera.front,
      camera_features: phone.specs.camera.features,
      battery: phone.specs.battery,
      charging: phone.specs.charging,
      os: phone.specs.os,
      weight: phone.specs.weight,
      dimensions: phone.specs.dimensions,
      colors: phone.specs.colors,
      features: phone.specs.features,
      rating: phone.rating,
      reviews: phone.reviews,
      availability: phone.availability,
      launch_date: phone.launchDate,
      category: phone.category
    }));

    console.log(`Inserting ${phoneRows.length} phone records...`);

    // Insert data in batches to avoid payload size limits
    const batchSize = 10;
    for (let i = 0; i < phoneRows.length; i += batchSize) {
      const batch = phoneRows.slice(i, i + batchSize);
      
      const { data, error } = await supabase
        .from('phones')
        .insert(batch);

      if (error) {
        console.error(`Error inserting batch ${Math.floor(i / batchSize) + 1}:`, error);
      } else {
        console.log(`Batch ${Math.floor(i / batchSize) + 1} inserted successfully (${batch.length} records)`);
      }
    }

    console.log('✅ Supabase population completed successfully!');
    console.log(`📊 Total records inserted: ${phoneRows.length}`);

    // Verify the data
    const { data: count, error: countError } = await supabase
      .from('phones')
      .select('id', { count: 'exact', head: true });

    if (countError) {
      console.error('Error verifying data:', countError);
    } else {
      console.log(`🔍 Verification: ${count} records found in database`);
    }

  } catch (error) {
    console.error('❌ Error populating Supabase:', error);
    process.exit(1);
  }
}

// Run the population script
populateSupabase();
