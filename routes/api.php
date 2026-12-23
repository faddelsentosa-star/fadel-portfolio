<?php

use App\Http\Controllers\Api\AiChatController;
use App\Http\Controllers\Api\MessageController;
use App\Http\Controllers\Api\V1\AdminMessageApiController;
use App\Http\Controllers\Api\V1\AdminProjectApiController;
use App\Http\Controllers\Api\V1\AiChatApiController;
use App\Http\Controllers\Api\V1\AuthApiController;
use App\Http\Controllers\Api\V1\MessageApiController;
use App\Http\Controllers\Api\V1\PublicPortfolioApiController;
use Illuminate\Support\Facades\Route;

/*
|--------------------------------------------------------------------------
| Legacy API Endpoints (Preserved for existing frontend compatibility)
|--------------------------------------------------------------------------
*/
Route::post('/messages', [MessageController::class, 'store'])
    ->middleware('throttle:10,1')
    ->name('api.messages.store');

Route::post('/ai-chat', AiChatController::class)
    ->middleware('throttle:30,1')
    ->name('api.ai-chat');

/*
|--------------------------------------------------------------------------
| REST API v1 (/api/v1/...)
|--------------------------------------------------------------------------
*/
Route::prefix('v1')->name('api.v1.')->group(function () {
    // Public Read-Only Endpoints (60 req/min per IP)
    Route::middleware('throttle:60,1')->group(function () {
        Route::get('/profile', [PublicPortfolioApiController::class, 'profile'])->name('profile');
        Route::get('/projects', [PublicPortfolioApiController::class, 'projects'])->name('projects.index');
        Route::get('/projects/{slug}', [PublicPortfolioApiController::class, 'showProject'])->name('projects.show');
        Route::get('/experiences', [PublicPortfolioApiController::class, 'experiences'])->name('experiences.index');
        Route::get('/skills', [PublicPortfolioApiController::class, 'skills'])->name('skills');
        Route::get('/progress', [PublicPortfolioApiController::class, 'progress'])->name('progress');
    });

    // Public Write Endpoints (Strict Rate Limits)
    Route::post('/messages', [MessageApiController::class, 'store'])
        ->middleware('throttle:5,1')
        ->name('messages.store');

    Route::post('/ai-chat', AiChatApiController::class)
        ->middleware('throttle:15,1')
        ->name('ai-chat');

    // Sanctum Authentication Login (Brute-force protection: 5 req/min per IP)
    Route::post('/auth/login', [AuthApiController::class, 'login'])
        ->middleware('throttle:5,1')
        ->name('auth.login');

    // Protected Admin Endpoints (Sanctum Bearer Token Required)
    Route::middleware(['auth:sanctum', 'throttle:60,1'])->group(function () {
        Route::get('/auth/me', [AuthApiController::class, 'me'])->name('auth.me');
        Route::post('/auth/logout', [AuthApiController::class, 'logout'])->name('auth.logout');

        Route::prefix('admin')->name('admin.')->group(function () {
            Route::post('/projects', [AdminProjectApiController::class, 'store'])->name('projects.store');
            Route::match(['put', 'patch'], '/projects/{project}', [AdminProjectApiController::class, 'update'])->name('projects.update');
            Route::delete('/projects/{project}', [AdminProjectApiController::class, 'destroy'])->name('projects.destroy');

            Route::get('/messages', [AdminMessageApiController::class, 'index'])->name('messages.index');
            Route::patch('/messages/{message}/read', [AdminMessageApiController::class, 'markRead'])->name('messages.read');
            Route::delete('/messages/{message}', [AdminMessageApiController::class, 'destroy'])->name('messages.destroy');
        });
    });
});
