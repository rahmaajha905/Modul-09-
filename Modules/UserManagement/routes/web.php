<?php

use Illuminate\Support\Facades\Route;
use Modules\UserManagement\Http\Controllers\UserManagementController;

Route::middleware(['auth', 'verified', 'role:admin'])->group(function () {
    Route::resource('usermanagements', UserManagementController::class)
        ->only(['index', 'store', 'update', 'destroy'])
        ->names('usermanagement');
});
