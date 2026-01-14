# Supabase Setup Guide

This guide will help you set up Supabase as a database for your phone shopping assistant.

## 🚀 Quick Setup

### 1. Create Supabase Project

1. Go to [supabase.com](https://supabase.com)
2. Sign up/Login and create a new project
3. Choose a region close to your users
4. Wait for the project to be created

### 2. Get Your Credentials

From your Supabase project dashboard:

1. **Project URL**: Go to Settings → API → Project URL
2. **Anon Key**: Go to Settings → API → Project API keys → anon public
3. **Service Role Key**: Go to Settings → API → Project API keys → service_role (keep this secret!)

### 3. Create Database Table

1. Go to your Supabase project dashboard
2. Navigate to SQL Editor
3. Copy and paste the contents of `supabase-schema.sql`
4. Click "Run" to create the table and indexes

### 4. Configure Environment Variables

Create a `.env.local` file in your project root:

```env
# Google Gemini API Key
NEXT_PUBLIC_GEMINI_API_KEY=your_gemini_api_key_here

# Data Source Configuration
NEXT_PUBLIC_USE_SUPABASE=true

# Supabase Configuration
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_anon_key_here

# Supabase Service Role Key (for data population)
SUPABASE_SERVICE_ROLE_KEY=your_service_role_key_here
```

### 5. Populate Database

Run the population script to transfer your JSON data to Supabase:

```bash
npm run populate-supabase
```

You should see output like:
```
Starting to populate Supabase with phone data...
Clearing existing phone data...
Existing data cleared successfully
Inserting 10 phone records...
Batch 1 inserted successfully (10 records)
✅ Supabase population completed successfully!
📊 Total records inserted: 10
🔍 Verification: 10 records found in database
```

## 🔄 Switching Between Data Sources

### Use Supabase (Recommended for Production)
```env
NEXT_PUBLIC_USE_SUPABASE=true
```

### Use JSON (Good for Development)
```env
NEXT_PUBLIC_USE_SUPABASE=false
```

## 🧪 Testing Your Setup

### 1. Test API Endpoint
Visit: `http://localhost:3000/api/phones`

You should see:
```json
{
  "success": true,
  "data": [...],
  "count": 10,
  "source": "supabase"
}
```

### 2. Test Chat Interface
1. Start your dev server: `npm run dev`
2. Ask: "Best Samsung phone under ₹30k"
3. The AI should fetch data from Supabase

## 📊 Database Schema

The `phones` table includes:

- **Basic Info**: id, name, brand, price, currency, image
- **Specifications**: display, processor, ram, storage, cameras, battery, etc.
- **Metadata**: rating, reviews, availability, launch_date, category
- **Timestamps**: created_at, updated_at

## 🔧 Troubleshooting

### Common Issues

1. **"Missing Supabase configuration"**
   - Check your `.env.local` file
   - Ensure all required environment variables are set

2. **"Error inserting batch"**
   - Check your Supabase service role key
   - Ensure the table was created successfully
   - Check Supabase logs for detailed errors

3. **"No data returned"**
   - Verify the table was populated: `npm run populate-supabase`
   - Check Row Level Security policies
   - Ensure anon key has read permissions

### Database Queries

You can test queries directly in Supabase SQL Editor:

```sql
-- Check if data exists
SELECT COUNT(*) FROM phones;

-- Get all Samsung phones
SELECT * FROM phones WHERE brand = 'Samsung';

-- Get phones under ₹30k
SELECT * FROM phones WHERE price <= 30000 ORDER BY rating DESC;
```

## 🚀 Production Deployment

### Vercel Deployment

1. Add environment variables in Vercel dashboard:
   - `NEXT_PUBLIC_GEMINI_API_KEY`
   - `NEXT_PUBLIC_USE_SUPABASE=true`
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`

2. Deploy your application

3. Run the population script after deployment:
   ```bash
   npm run populate-supabase
   ```

## 📈 Benefits of Supabase

- **Real-time updates**: Changes reflect immediately
- **Scalability**: Handle thousands of phones
- **Query performance**: Indexed searches are fast
- **Data integrity**: Structured schema with constraints
- **Easy management**: Web dashboard for data management
- **Backup & Recovery**: Automatic backups
- **Security**: Row Level Security policies

## 🔄 Data Management

### Adding New Phones

1. **Via Supabase Dashboard**: Use the table editor
2. **Via API**: Create endpoints for CRUD operations
3. **Via Script**: Extend the population script

### Updating Existing Data

```sql
-- Update phone price
UPDATE phones SET price = 25000 WHERE id = 'pixel-8a';

-- Update phone rating
UPDATE phones SET rating = 4.5 WHERE id = 'iphone-15';
```

### Backup Data

Supabase automatically backs up your data, but you can also export:

```sql
-- Export all phone data
SELECT * FROM phones;
```

---

**Your phone shopping assistant is now powered by Supabase! 🎉**
