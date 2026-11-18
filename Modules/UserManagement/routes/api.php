<?php

use Illuminate\Support\Facades\Route;
use Modules\UserManagement\Http\Controllers\UserManagementController;

Route::middleware(['auth:sanctum', 'role:admin'])->prefix('v1')->group(function () {
    Route::apiResource('usermanagements', UserManagementController::class)
        ->only(['index', 'store', 'update', 'destroy'])
        ->names('usermanagement');
});
