<?php

use App\Http\Controllers\ActivityController;
use App\Http\Controllers\ActivityEvaluationController;
use App\Http\Controllers\CooperativeContractController;
use App\Http\Controllers\ProposalSubmissionController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;

Route::get('/', function () {
    return Inertia::render('welcome');
})->name('home');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/private/{folder}/{filename}', function ($folder, $filename) {
        $file_path = Storage::disk('local')->path($folder . '/' . $filename);
        return response()->file($file_path);
    });

    Route::get('dashboard', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');

    Route::controller(UserController::class)->prefix('actor')->group(function () {
        Route::get('/', 'getAllActor');
        Route::get('/{id}/admin', 'getAdministratorByID');
        Route::get('/{id}/partner', 'getPartnerByID');
    });

    Route::controller(ProposalSubmissionController::class)->prefix('proposal-submission')->group(function () {
        Route::get('/add', 'showProposalSubmissionForm');
        Route::post('/add', 'addPartner');
        Route::post('/submit', 'submitProposal');
        Route::get('/{id}', 'getProposalSubmissionByID')->name('proposal-detail');
        Route::post('/{id}/review', 'reviewProposal');
        Route::get('/', 'getAllProposalSubmission')->name('proposal-submissions');
        Route::patch('/{id}/edit', 'editProposalSubmission');
    });

    Route::controller(CooperativeContractController::class)->prefix('cooperative-contract')->group(function () {
        Route::get('/{id}/add', 'showCooperativeContractForm');
        Route::post('/add', 'addCooperativeContract');
        Route::get('/', 'getAllCooperativeContracts')->name('cooperative-contracts');
        Route::get('/{id}/in-review/edit', 'showCooperativeContractInReviewForm');
        Route::put('/{id}/in-review/edit', 'editCooperativeContractInReview');
        Route::get('/{id}/in-finalization/edit', 'showCooperativeContractInFinalizationForm');
        Route::put('/{id}/in-finalization/edit', 'editCooperativeContractInFinalization');
        Route::get('/{id}/in-active/edit', 'showCooperativeContractInActiveForm');
        Route::put('/{id}/in-active/edit', 'editCooperativeContractInActive');
    });

    Route::controller(ActivityController::class)->prefix('activity')->group(function () {
        Route::get('/', 'getAllActivities');
        Route::get('/{id}', 'getActivityByID');
        Route::patch('/{id}/pay', 'payActivity');
    });

    Route::controller(ActivityEvaluationController::class)->prefix('activity-evaluation')->group(function () {
        Route::get('/', 'getAllActivityEvaluations');
        Route::get('/{id}', 'getActivityEvaluationByID');
    });
});

require __DIR__ . '/settings.php';
require __DIR__ . '/auth.php';
