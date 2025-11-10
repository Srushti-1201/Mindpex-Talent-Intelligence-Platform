import { NextRequest, NextResponse } from 'next/server';
import { supabase } from '@/lib/supabase';

export async function GET() {
  try {
    const { data: employees, error } = await supabase
      .from('employees')
      .select('*')
      .order('id', { ascending: false });

    if (error) {
      console.error('Error fetching employees:', error);
      return NextResponse.json(
        { error: 'Failed to fetch employees' },
        { status: 500 }
      );
    }

    return NextResponse.json({ employees: employees || [] });
  } catch (error) {
    console.error('Error fetching employees:', error);
    return NextResponse.json(
      { error: 'Failed to fetch employees' },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, email, position, department } = body;

    // Validation
    if (!name || !email || !position || !department) {
      return NextResponse.json(
        { error: 'All fields are required' },
        { status: 400 }
      );
    }

    // Check if email already exists
    const { data: existingEmployee, error: checkError } = await supabase
      .from('employees')
      .select('id')
      .eq('email', email.trim().toLowerCase())
      .single();

    if (checkError && checkError.code !== 'PGRST116') { // PGRST116 is "not found"
      console.error('Error checking existing employee:', checkError);
      return NextResponse.json(
        { error: 'Failed to validate employee data' },
        { status: 500 }
      );
    }

    if (existingEmployee) {
      return NextResponse.json(
        { error: 'Employee with this email already exists' },
        { status: 409 }
      );
    }

    // Create new employee
    const { data: newEmployee, error: insertError } = await supabase
      .from('employees')
      .insert([
        {
          name: name.trim(),
          email: email.trim().toLowerCase(),
          position: position.trim(),
          department: department.trim(),
        }
      ])
      .select()
      .single();

    if (insertError) {
      console.error('Error adding employee:', insertError);
      return NextResponse.json(
        { error: 'Failed to add employee' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { employee: newEmployee, message: 'Employee added successfully' },
      { status: 201 }
    );
  } catch (error) {
    console.error('Error adding employee:', error);
    return NextResponse.json(
      { error: 'Failed to add employee' },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const id = searchParams.get('id');

    if (!id) {
      return NextResponse.json(
        { error: 'Employee ID is required' },
        { status: 400 }
      );
    }

    const employeeId = parseInt(id);

    // Delete employee
    const { data: deletedEmployee, error: deleteError } = await supabase
      .from('employees')
      .delete()
      .eq('id', employeeId)
      .select()
      .single();

    if (deleteError) {
      console.error('Error removing employee:', deleteError);
      if (deleteError.code === 'PGRST116') { // Not found
        return NextResponse.json(
          { error: 'Employee not found' },
          { status: 404 }
        );
      }
      return NextResponse.json(
        { error: 'Failed to remove employee' },
        { status: 500 }
      );
    }

    return NextResponse.json(
      { employee: deletedEmployee, message: 'Employee removed successfully' },
      { status: 200 }
    );
  } catch (error) {
    console.error('Error removing employee:', error);
    return NextResponse.json(
      { error: 'Failed to remove employee' },
      { status: 500 }
    );
  }
}
