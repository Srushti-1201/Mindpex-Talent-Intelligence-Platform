import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import { parse } from 'csv-parse/sync';
import { supabase } from '@/lib/supabase';

export async function POST() {
  try {
    // Path to the CSV file in the public directory
    const csvPath = path.join(process.cwd(), 'public', 'WA_Fn-UseC_-HR-Employee-Attrition.csv');

    // Check if file exists
    if (!fs.existsSync(csvPath)) {
      return NextResponse.json(
        { error: 'HR dataset not found' },
        { status: 404 }
      );
    }

    // Read the CSV file
    const csvContent = fs.readFileSync(csvPath, 'utf-8');

    // Parse CSV data
    const records = parse(csvContent, {
      columns: true,
      skip_empty_lines: true,
      trim: true,
    });

    // Map CSV records to Employee format with full HR dataset fields
    const employees = records.map((record: any) => ({
      employee_number: parseInt(record.EmployeeNumber),
      age: parseInt(record.Age),
      attrition: record.Attrition,
      business_travel: record.BusinessTravel,
      daily_rate: parseInt(record.DailyRate),
      department: record.Department,
      distance_from_home: parseInt(record.DistanceFromHome),
      education: parseInt(record.Education),
      education_field: record.EducationField,
      employee_count: parseInt(record.EmployeeCount),
      environment_satisfaction: parseInt(record.EnvironmentSatisfaction),
      gender: record.Gender,
      hourly_rate: parseInt(record.HourlyRate),
      job_involvement: parseInt(record.JobInvolvement),
      job_level: parseInt(record.JobLevel),
      job_role: record.JobRole,
      job_satisfaction: parseInt(record.JobSatisfaction),
      marital_status: record.MaritalStatus,
      monthly_income: parseInt(record.MonthlyIncome),
      monthly_rate: parseInt(record.MonthlyRate),
      num_companies_worked: parseInt(record.NumCompaniesWorked),
      over18: record.Over18,
      overtime: record.OverTime,
      percent_salary_hike: parseInt(record.PercentSalaryHike),
      performance_rating: parseInt(record.PerformanceRating),
      relationship_satisfaction: parseInt(record.RelationshipSatisfaction),
      standard_hours: parseInt(record.StandardHours),
      stock_option_level: parseInt(record.StockOptionLevel),
      total_working_years: parseInt(record.TotalWorkingYears),
      training_times_last_year: parseInt(record.TrainingTimesLastYear),
      work_life_balance: parseInt(record.WorkLifeBalance),
      years_at_company: parseInt(record.YearsAtCompany),
      years_in_current_role: parseInt(record.YearsInCurrentRole),
      years_since_last_promotion: parseInt(record.YearsSinceLastPromotion),
      years_with_curr_manager: parseInt(record.YearsWithCurrManager),
    }));

    // Insert into Supabase employees table
    const { data, error } = await supabase
      .from('employees')
      .upsert(employees, { onConflict: 'employee_number' });

    if (error) {
      console.error('Error importing dataset:', error);
      return NextResponse.json(
        { error: 'Failed to import dataset' },
        { status: 500 }
      );
    }

    return NextResponse.json({
      message: 'Dataset imported successfully',
      count: employees.length,
    });
  } catch (error) {
    console.error('Error importing dataset:', error);
    return NextResponse.json(
      { error: 'Failed to import dataset' },
      { status: 500 }
    );
  }
}
