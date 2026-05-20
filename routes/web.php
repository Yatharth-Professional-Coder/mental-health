<?php

use App\Http\Controllers\AssessmentController;
use App\Http\Controllers\ProfileController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('Welcome', [
        'canLogin' => Route::has('login'),
        'canRegister' => Route::has('register'),
        'laravelVersion' => Application::VERSION,
        'phpVersion' => PHP_VERSION,
    ]);
});

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/dashboard', [AssessmentController::class, 'index'])->name('dashboard');
    
    // Assessment
    Route::get('/assessment', [AssessmentController::class, 'create'])->name('assessment.create');
    Route::post('/assessment', [AssessmentController::class, 'store'])->name('assessment.store');

    // Mood Tracking
    Route::get('/mood', [\App\Http\Controllers\MoodController::class, 'index'])->name('mood.index');
    Route::post('/mood', [\App\Http\Controllers\MoodController::class, 'store'])->name('mood.store');

    // Journaling
    Route::get('/journal', [\App\Http\Controllers\JournalController::class, 'index'])->name('journal.index');
    Route::post('/journal', [\App\Http\Controllers\JournalController::class, 'store'])->name('journal.store');

    // AI Chatbot
    Route::get('/chat', [\App\Http\Controllers\ChatController::class, 'index'])->name('chat.index');
    Route::post('/chat/message', [\App\Http\Controllers\ChatController::class, 'message'])->name('chat.message');

    // Therapist Booking
    Route::get('/therapists', [\App\Http\Controllers\TherapistController::class, 'index'])->name('therapists.index');
    Route::get('/therapists/{therapist}', [\App\Http\Controllers\TherapistController::class, 'show'])->name('therapists.show');
    
    // Appointments
    Route::get('/appointments', [\App\Http\Controllers\AppointmentController::class, 'index'])->name('appointments.index');
    Route::post('/appointments', [\App\Http\Controllers\AppointmentController::class, 'store'])->name('appointments.store');
    Route::delete('/appointments/{appointment}', [\App\Http\Controllers\AppointmentController::class, 'destroy'])->name('appointments.destroy');
});

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});

require __DIR__.'/auth.php';
