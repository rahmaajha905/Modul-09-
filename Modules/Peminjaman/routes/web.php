<?php

use Illuminate\Support\Facades\Route;
use Modules\Peminjaman\Http\Controllers\PeminjamanController;

Route::middleware(['auth', 'verified'])->group(function () {
    Route::resource('peminjaman', PeminjamanController::class)
        ->names('peminjaman');
});