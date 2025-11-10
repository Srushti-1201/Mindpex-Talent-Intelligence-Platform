# HR Data Dashboard Implementation Plan

## Overview
Create a comprehensive HR data dashboard to visualize employee attrition data from the CSV dataset. The dashboard will display key metrics and charts on the admin page.

## Tasks
- [x] Install chart library (Recharts) for data visualization
- [x] Update admin page to fetch HR data from /api/hr-data
- [x] Add HR-specific stats cards (Attrition Rate, Total Employees, Department Distribution)
- [x] Implement charts for:
  - Attrition by Department
  - Age Distribution
  - Job Satisfaction vs Attrition
- [x] Style the dashboard with consistent UI
- [ ] Test data loading and error handling
- [ ] Fix Supabase database schema for employees table
- [ ] Import HR dataset into Supabase employees table

## New Tasks for SQL Integration
- [ ] Update create_employees_table.sql with full HR dataset schema
- [ ] Update Employee interface in supabase.ts
- [ ] Update import-dataset API to map all CSV fields
- [ ] Add import dataset button to admin employees page
- [ ] Test dataset import functionality
