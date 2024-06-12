<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\ProjectController;
use App\Http\Controllers\TaskController;
use App\Http\Controllers\UserController;
use App\Http\Controllers\SprintController;
use App\Http\Controllers\CommentController;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::redirect('/', '/dashboard');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/dashboard', fn()=> Inertia::render('Dashboard'))->name('dashboard');
    // Route::put('/tasks/{task}/update-status', [TaskController::class, 'updateStatus']);
    Route::resource('project', ProjectController::class);
    Route::resource('sprint', SprintController::class);
    Route::get('/task/my-tasks', [TaskController::class, 'myTasks'])
    ->name('task.myTasks');
    Route::post('/task/{task}/update-status', [TaskController::class, 'updateStatus'])->name('tasks.update-status');
    Route::resource('task', TaskController::class);
    Route::post('/task/{task}/comment', [CommentController::class, 'store'])->name('comment.store');
    Route::delete('/comments/{comment}', [CommentController::class, 'destroy'])->name('comment.destroy');
    Route::resource('user', UserController::class);
});

Route::middleware('auth')->group(function () {
    Route::get('/profile', [ProfileController::class, 'edit'])->name('profile.edit');
    Route::patch('/profile', [ProfileController::class, 'update'])->name('profile.update');
    Route::delete('/profile', [ProfileController::class, 'destroy'])->name('profile.destroy');
});


require __DIR__.'/auth.php';
