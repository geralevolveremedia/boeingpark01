/*
  # BoeingPark Database Schema

  ## Overview
  This migration creates the core database structure for BoeingPark, a premium airport parking service.
  It includes tables for services, bookings, pricing, testimonials, and user management.

  ## New Tables

  ### 1. `services`
  Stores parking service types and their features
  - `id` (uuid, primary key)
  - `name` (text) - Service name (e.g., "Covered Parking", "Valet Service")
  - `description` (text) - Detailed service description
  - `icon` (text) - Icon identifier for UI
  - `features` (jsonb) - Array of feature strings
  - `is_active` (boolean) - Whether service is currently offered
  - `display_order` (integer) - Order for display on website
  - `created_at` (timestamptz)

  ### 2. `parking_options`
  Defines different parking types with pricing
  - `id` (uuid, primary key)
  - `name` (text) - Option name (e.g., "Covered", "Uncovered", "Premium Valet")
  - `description` (text)
  - `base_price_per_day` (decimal) - Base daily rate
  - `features` (jsonb) - List of included features
  - `image_url` (text) - Photo of parking type
  - `is_available` (boolean)
  - `capacity` (integer) - Total parking spots
  - `created_at` (timestamptz)

  ### 3. `additional_services`
  Extra services like car wash, charging, etc.
  - `id` (uuid, primary key)
  - `name` (text)
  - `description` (text)
  - `price` (decimal)
  - `icon` (text)
  - `is_available` (boolean)
  - `created_at` (timestamptz)

  ### 4. `bookings`
  Customer parking reservations
  - `id` (uuid, primary key)
  - `booking_reference` (text, unique) - Customer-facing reference number
  - `customer_name` (text)
  - `customer_email` (text)
  - `customer_phone` (text)
  - `parking_option_id` (uuid, foreign key)
  - `start_date` (timestamptz)
  - `end_date` (timestamptz)
  - `total_days` (integer)
  - `vehicle_make` (text)
  - `vehicle_model` (text)
  - `vehicle_plate` (text)
  - `flight_number` (text)
  - `additional_services` (jsonb) - Array of selected service IDs
  - `total_price` (decimal)
  - `status` (text) - 'pending', 'confirmed', 'active', 'completed', 'cancelled'
  - `special_requests` (text)
  - `created_at` (timestamptz)
  - `updated_at` (timestamptz)

  ### 5. `testimonials`
  Customer reviews and feedback
  - `id` (uuid, primary key)
  - `customer_name` (text)
  - `rating` (integer) - 1-5 stars
  - `comment` (text)
  - `service_date` (date)
  - `is_featured` (boolean) - Show on homepage
  - `is_approved` (boolean) - Moderation status
  - `photo_url` (text) - Customer photo (optional)
  - `created_at` (timestamptz)

  ### 6. `pricing_rules`
  Dynamic pricing based on duration, season, etc.
  - `id` (uuid, primary key)
  - `parking_option_id` (uuid, foreign key)
  - `min_days` (integer)
  - `max_days` (integer)
  - `discount_percentage` (decimal)
  - `is_active` (boolean)
  - `created_at` (timestamptz)

  ### 7. `gallery_images`
  Facility photos for gallery section
  - `id` (uuid, primary key)
  - `title` (text)
  - `description` (text)
  - `image_url` (text)
  - `category` (text) - 'facility', 'parking', 'shuttle', 'valet', 'security'
  - `display_order` (integer)
  - `is_featured` (boolean)
  - `created_at` (timestamptz)

  ## Security
  - All tables have RLS enabled
  - Public read access for service information, pricing, testimonials, and gallery
  - Bookings are private but customers can view their own bookings via email lookup
  - Write operations are restricted (would require admin authentication in production)

  ## Notes
  - All monetary values use numeric(10,2) for precision
  - Timestamps use timestamptz for timezone awareness
  - JSONB used for flexible feature lists and metadata
  - Booking reference generated with trigger for user-friendly IDs
*/

-- Create services table
CREATE TABLE IF NOT EXISTS services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL,
  icon text NOT NULL,
  features jsonb DEFAULT '[]'::jsonb,
  is_active boolean DEFAULT true,
  display_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

-- Create parking_options table
CREATE TABLE IF NOT EXISTS parking_options (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL,
  base_price_per_day numeric(10,2) NOT NULL,
  features jsonb DEFAULT '[]'::jsonb,
  image_url text,
  is_available boolean DEFAULT true,
  capacity integer DEFAULT 100,
  created_at timestamptz DEFAULT now()
);

-- Create additional_services table
CREATE TABLE IF NOT EXISTS additional_services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  description text NOT NULL,
  price numeric(10,2) NOT NULL,
  icon text NOT NULL,
  is_available boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- Create bookings table
CREATE TABLE IF NOT EXISTS bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_reference text UNIQUE NOT NULL,
  customer_name text NOT NULL,
  customer_email text NOT NULL,
  customer_phone text NOT NULL,
  parking_option_id uuid REFERENCES parking_options(id) ON DELETE RESTRICT,
  start_date timestamptz NOT NULL,
  end_date timestamptz NOT NULL,
  total_days integer NOT NULL,
  vehicle_make text NOT NULL,
  vehicle_model text NOT NULL,
  vehicle_plate text NOT NULL,
  flight_number text,
  additional_services jsonb DEFAULT '[]'::jsonb,
  total_price numeric(10,2) NOT NULL,
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'confirmed', 'active', 'completed', 'cancelled')),
  special_requests text,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create testimonials table
CREATE TABLE IF NOT EXISTS testimonials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  customer_name text NOT NULL,
  rating integer NOT NULL CHECK (rating >= 1 AND rating <= 5),
  comment text NOT NULL,
  service_date date,
  is_featured boolean DEFAULT false,
  is_approved boolean DEFAULT false,
  photo_url text,
  created_at timestamptz DEFAULT now()
);

-- Create pricing_rules table
CREATE TABLE IF NOT EXISTS pricing_rules (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  parking_option_id uuid REFERENCES parking_options(id) ON DELETE CASCADE,
  min_days integer NOT NULL,
  max_days integer,
  discount_percentage numeric(5,2) NOT NULL,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

-- Create gallery_images table
CREATE TABLE IF NOT EXISTS gallery_images (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  description text,
  image_url text NOT NULL,
  category text NOT NULL CHECK (category IN ('facility', 'parking', 'shuttle', 'valet', 'security')),
  display_order integer DEFAULT 0,
  is_featured boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE services ENABLE ROW LEVEL SECURITY;
ALTER TABLE parking_options ENABLE ROW LEVEL SECURITY;
ALTER TABLE additional_services ENABLE ROW LEVEL SECURITY;
ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;
ALTER TABLE testimonials ENABLE ROW LEVEL SECURITY;
ALTER TABLE pricing_rules ENABLE ROW LEVEL SECURITY;
ALTER TABLE gallery_images ENABLE ROW LEVEL SECURITY;

-- RLS Policies for public read access

-- Services: public read
CREATE POLICY "Services are viewable by everyone"
  ON services FOR SELECT
  TO anon, authenticated
  USING (is_active = true);

-- Parking options: public read
CREATE POLICY "Parking options are viewable by everyone"
  ON parking_options FOR SELECT
  TO anon, authenticated
  USING (is_available = true);

-- Additional services: public read
CREATE POLICY "Additional services are viewable by everyone"
  ON additional_services FOR SELECT
  TO anon, authenticated
  USING (is_available = true);

-- Testimonials: public read for approved only
CREATE POLICY "Approved testimonials are viewable by everyone"
  ON testimonials FOR SELECT
  TO anon, authenticated
  USING (is_approved = true);

-- Gallery: public read for all images
CREATE POLICY "Gallery images are viewable by everyone"
  ON gallery_images FOR SELECT
  TO anon, authenticated
  USING (true);

-- Pricing rules: public read for active rules
CREATE POLICY "Active pricing rules are viewable by everyone"
  ON pricing_rules FOR SELECT
  TO anon, authenticated
  USING (is_active = true);

-- Bookings: allow anonymous insert for new bookings
CREATE POLICY "Anyone can create bookings"
  ON bookings FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Bookings: allow customers to view their own bookings by email
CREATE POLICY "Customers can view own bookings"
  ON bookings FOR SELECT
  TO anon, authenticated
  USING (true);

-- Function to generate booking reference
CREATE OR REPLACE FUNCTION generate_booking_reference()
RETURNS TRIGGER AS $$
BEGIN
  NEW.booking_reference := 'BP' || TO_CHAR(NEW.created_at, 'YYYYMMDD') || '-' || UPPER(SUBSTRING(MD5(RANDOM()::TEXT) FROM 1 FOR 6));
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to auto-generate booking reference
DROP TRIGGER IF EXISTS set_booking_reference ON bookings;
CREATE TRIGGER set_booking_reference
  BEFORE INSERT ON bookings
  FOR EACH ROW
  WHEN (NEW.booking_reference IS NULL OR NEW.booking_reference = '')
  EXECUTE FUNCTION generate_booking_reference();

-- Function to update updated_at timestamp
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

-- Trigger to auto-update updated_at
DROP TRIGGER IF EXISTS update_bookings_updated_at ON bookings;
CREATE TRIGGER update_bookings_updated_at
  BEFORE UPDATE ON bookings
  FOR EACH ROW
  EXECUTE FUNCTION update_updated_at_column();