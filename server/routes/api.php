<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\AuthController;
use App\Http\Controllers\DepartmentController;
use App\Http\Controllers\EmployeeController;
use App\Http\Controllers\ProjectController;

Route::get('/user', function (Request $request) {
    return $request->user();
})->middleware('auth:sanctum');

Route::post('/departments', function (Request $request) {
    $validated = $request->validate([
        'name' => 'required|string|max:255',
    ]);
    return Department::create($validated);
});

Route::apiResource('departments', DepartmentController::class);
Route::apiResource('employees', EmployeeController::class);

Route::post("register", [AuthController::class, "register"]);
Route::post("login", [AuthController::class, "login"]);
Route::post("profile", [AuthController::class, "profile"])->middleware('auth:sanctum');

Route::apiResource('projects', ProjectController::class);

Route::get('/employees/{id}', [EmployeeController::class, 'show']);
Route::get('/departments/{id}', [DepartmentController::class, 'show']);
Route::get('/projects/{id}', [ProjectController::class, 'show']);
