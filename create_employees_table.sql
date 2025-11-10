-- Create employees table for HR analytics with full dataset fields
CREATE TABLE IF NOT EXISTS employees (
  id SERIAL PRIMARY KEY,
  age INTEGER,
  attrition VARCHAR(10),
  business_travel VARCHAR(50),
  daily_rate INTEGER,
  department VARCHAR(100),
  distance_from_home INTEGER,
  education INTEGER,
  education_field VARCHAR(100),
  employee_count INTEGER,
  employee_number INTEGER UNIQUE,
  environment_satisfaction INTEGER,
  gender VARCHAR(10),
  hourly_rate INTEGER,
  job_involvement INTEGER,
  job_level INTEGER,
  job_role VARCHAR(100),
  job_satisfaction INTEGER,
  marital_status VARCHAR(20),
  monthly_income INTEGER,
  monthly_rate INTEGER,
  num_companies_worked INTEGER,
  over18 VARCHAR(5),
  overtime VARCHAR(5),
  percent_salary_hike INTEGER,
  performance_rating INTEGER,
  relationship_satisfaction INTEGER,
  standard_hours INTEGER,
  stock_option_level INTEGER,
  total_working_years INTEGER,
  training_times_last_year INTEGER,
  work_life_balance INTEGER,
  years_at_company INTEGER,
  years_in_current_role INTEGER,
  years_since_last_promotion INTEGER,
  years_with_curr_manager INTEGER,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_employees_employee_number ON employees(employee_number);
CREATE INDEX IF NOT EXISTS idx_employees_department ON employees(department);
CREATE INDEX IF NOT EXISTS idx_employees_attrition ON employees(attrition);
CREATE INDEX IF NOT EXISTS idx_employees_job_role ON employees(job_role);
CREATE INDEX IF NOT EXISTS idx_employees_age ON employees(age);

-- Enable Row Level Security (RLS)
ALTER TABLE employees ENABLE ROW LEVEL SECURITY;

-- Create policy to allow authenticated users to read all employees
CREATE POLICY "Allow authenticated users to read employees" ON employees
  FOR SELECT USING (auth.role() = 'authenticated');

-- Create policy to allow authenticated users to insert employees
CREATE POLICY "Allow authenticated users to insert employees" ON employees
  FOR INSERT WITH CHECK (auth.role() = 'authenticated');

-- Create policy to allow authenticated users to update employees
CREATE POLICY "Allow authenticated users to update employees" ON employees
  FOR UPDATE USING (auth.role() = 'authenticated');

-- Create policy to allow authenticated users to delete employees
CREATE POLICY "Allow authenticated users to delete employees" ON employees
  FOR DELETE USING (auth.role() = 'authenticated');
