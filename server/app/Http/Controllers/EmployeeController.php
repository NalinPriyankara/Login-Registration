<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Employee;

class EmployeeController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        return response()->json(
            Employee::with('department', 'project')->paginate(3)
        );
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $data = $request->validate([
            'first_name' => 'required|string',
            'last_name' => 'required|string',
            'email' => 'required|email|unique:employees,email',
            'department_id' => 'required|exists:departments,id',
            'project_id' => 'nullable|exists:projects,id',
        ]);
        $emp = Employee::create($data);
        return response()->json($emp->load('department', 'project'), 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $emp = Employee::with('department', 'project')->findOrFail($id);
        if (!$emp) {
            return response()->json(['message' => 'Employee not found'], 404);
        }
        return response()->json($emp);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $emp = Employee::find($id);
        if (!$emp) {
            return response()->json(['message' => 'Employee not found'], 404);
        }
        $data = $request->validate([
        'first_name' => 'required|string',
        'last_name' => 'required|string',
        'email' => 'required|email|unique:employees,email,' . $emp->id,
        'department_id' => 'required|exists:departments,id',
        'project_id' => 'nullable|exists:projects,id',
    ]);

    $emp->update($data);

    return response()->json($emp->load('department', 'project'), 200);
}

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $emp = Employee::find($id);
        if (!$emp) {
            return response()->json(['message' => 'Employee not found'], 404);
        }
        $emp->delete();
        return response()->json(['message' => 'Employee deleted']);
    }
}
