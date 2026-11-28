-- Database initialization script for RTRWH
-- This script runs when the database container starts for the first time

-- Create extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "postgis";
CREATE EXTENSION IF NOT EXISTS "postgis_topology";

-- Create any additional database setup here
-- The main application will handle table creation through SQLAlchemy
