<?php

use App\Http\Controllers\Admin\AdminAuthController;
use App\Http\Controllers\Admin\AdminDashboardController;
use App\Http\Controllers\ContactController;
use App\Http\Controllers\PortfolioController;
use App\Http\Controllers\ProjectPdfController;
use Illuminate\Support\Facades\Route;

// Public Inertia Portfolio Routes
Route::get('/', [PortfolioController::class, 'home'])->name('home');
Route::get('/about', [PortfolioController::class, 'about'])->name('about');
Route::get('/pengalaman', [PortfolioController::class, 'experience'])->name('experience');
Route::get('/skill', [PortfolioController::class, 'skills'])->name('skills');
Route::get('/progres', [PortfolioController::class, 'progress'])->name('progress');
Route::get('/proyek', [PortfolioController::class, 'projects'])->name('projects');
Route::get('/projects/{slug}/export-pdf', [ProjectPdfController::class, 'export'])
    ->middleware('throttle:20,1')
    ->name('projects.export-pdf');
Route::get('/kontak', [PortfolioController::class, 'contact'])->name('contact');
Route::post('/kontak', [ContactController::class, 'store'])
    ->middleware('throttle:10,1')
    ->name('contact.store');

// Admin Mini-Dashboard Auth & CRUD
Route::prefix('admin')->name('admin.')->group(function () {
    Route::get('/login', [AdminAuthController::class, 'showLogin'])->name('login');
    Route::post('/login', [AdminAuthController::class, 'login'])
        ->middleware('throttle:6,1')
        ->name('login.submit');

    Route::middleware('auth')->group(function () {
        Route::post('/logout', [AdminAuthController::class, 'logout'])->name('logout');
        Route::get('/', [AdminDashboardController::class, 'index'])->name('dashboard');

        Route::post('/profile-photo', [AdminDashboardController::class, 'updateProfilePhoto'])->name('profile-photo.update');
        Route::delete('/profile-photo', [AdminDashboardController::class, 'destroyProfilePhoto'])->name('profile-photo.destroy');

        Route::post('/projects', [AdminDashboardController::class, 'storeProject'])->name('projects.store');
        Route::put('/projects/{project}', [AdminDashboardController::class, 'updateProject'])->name('projects.update');
        Route::delete('/projects/{project}', [AdminDashboardController::class, 'destroyProject'])->name('projects.destroy');

        Route::patch('/messages/{contactMessage}/toggle-read', [AdminDashboardController::class, 'toggleMessageRead'])->name('messages.toggle-read');
        Route::delete('/messages/{contactMessage}', [AdminDashboardController::class, 'destroyMessage'])->name('messages.destroy');
    });
});
