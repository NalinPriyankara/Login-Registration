<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use App\Models\Department;

class DepartmentController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index(Request $request)
    {
        $withEmployees = filter_var($request->query('withEmployees', true), FILTER_VALIDATE_BOOLEAN);
        $perPage = $request->query('per_page', 3);

        $query = Department::query();
        if ($withEmployees) {
            $query->with('employees');
        }

        return response()->json($query->paginate($perPage));
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
        $data = $request->validate([
            'name' => 'required|string|unique:departments,name',
        ]);
        $dept = Department::create($data);
        return response()->json($dept, 201);
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
        $dept = Department::with('employees')->find($id);
        if (!$dept) {
            return response()->json(['message' => 'Department not found'], 404);
        }
        return response()->json($dept);
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {
        $dept = Department::find($id);
        if (!$dept) {
            return response()->json(['message' => 'Department not found'], 404);
        }
        $data = $request->validate([
            'name' => 'required|string|unique:departments,name,' . $id,
        ]);
        $dept->update($data);
        return response()->json($dept);
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $dept = Department::find($id);
        if (!$dept) {
            return response()->json(['message' => 'Department not found'], 404);
        }
        $dept->delete();
        return response()->json(['message' => 'Department deleted']);
    }
}
