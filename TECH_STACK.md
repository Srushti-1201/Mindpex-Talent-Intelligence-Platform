# Technology Stack Document

This document outlines all technologies and tools used in the HR Data Dashboard project, prepared for the stand-up call.

## Frontend
- **Next.js** (v16.0.1): React framework for server-side rendering and API routes
- **React** (v19.2.0): UI library for building components
- **React DOM** (v19.2.0): React rendering library
- **TypeScript** (v5): Typed JavaScript for better code reliability
- **Tailwind CSS** (v4): Utility-first CSS framework for styling
- **Recharts** (v3.3.0): Chart library for data visualization

## Backend & APIs
- **Next.js API Routes**: Serverless functions for handling requests (e.g., /api/employees, /api/hr-data, /api/import-dataset)
- **Supabase Auth Helpers Next.js** (v0.10.0): Authentication helpers for Next.js
- **Supabase SSR** (v0.7.0): Server-side rendering support for Supabase
- **Supabase JS** (v2.80.0): JavaScript client for Supabase database and auth

## Database
- **Supabase**: Backend-as-a-Service providing PostgreSQL database, authentication, and real-time features
- **PostgreSQL**: Relational database (via Supabase) with Row Level Security (RLS) policies

## Data Processing & Import
- **Python**: Scripting language for dataset download (using kagglehub library)
- **kagglehub**: Python library for downloading datasets from Kaggle
- **csv-parse** (v6.1.0): JavaScript library for parsing CSV files

## Development Tools
- **ESLint** (v9): Linting tool for code quality
- **PostCSS**: CSS processing tool (with Tailwind CSS)
- **TypeScript Compiler**: For type checking
- **Node.js** (implied by package.json): Runtime for Next.js and dependencies

## Deployment
- **Vercel**: Platform for deploying Next.js applications (recommended in README)

## Other
- **Git**: Version control (implied by .gitignore presence)
- **npm**: Package manager for JavaScript dependencies

## Key Features Implemented
- User authentication (login/signup) via Supabase
- Employee data management with CRUD operations
- HR analytics dashboard with charts (attrition rates, department distribution, etc.)
- Dataset import from CSV to Supabase database
- Responsive UI with Tailwind CSS

This stack enables a full-stack web application for HR data visualization with modern, scalable technologies.
