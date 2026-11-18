<?php

use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Auth;

Route::inertia('/', 'welcome')->name('home');

// Dashboard umum
Route::middleware(['auth', 'verified'])->group(function () {
    Route::inertia('dashboard', 'dashboard')->name('dashboard');
});

// Halaman khusus admin
Route::middleware(['auth', 'verified', 'role:admin'])->group(function () {
    Route::inertia('/admin/dashboard', 'dashboard')
        ->name('admin.dashboard');
});

// Halaman khusus user
Route::middleware(['auth', 'verified', 'role:user'])->group(function () {
    Route::inertia('/user/dashboard', 'dashboard')
        ->name('user.dashboard');
});

// Cek akun yang sedang login (sementara)
Route::get('/cek-role', function () {
    $akun = Auth::user();

    return response()->json([
        'email' => $akun?->email,
        'role' => $akun?->role,
    ]);
})->middleware('auth');

require __DIR__.'/settings.php';
