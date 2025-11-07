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
    });

    Route::controller(CooperativeContractController::class)->prefix('cooperative-contract')->group(function () {
        Route::get('/{id}/add', 'showCooperativeContractForm');
        Route::post('/add', 'addCooperativeContract');
        Route::get('/', 'getAllCooperativeContracts')->name('cooperative-contracts');
        Route::get('/{id}/in-review', 'showCooperativeContractInReviewForm');
        Route::post('/{id}/review', 'reviewCooperativeContract');
        Route::get('/{id}/in-finalize', 'showCooperativeContractInFinalizationForm');
        Route::post('/{id}/finalize', 'finalizeCooperativeContract');
        Route::get('/{id}/final', 'getFinalContractByID');
    });

    Route::controller(ActivityController::class)->prefix('activity')->group(function () {
        Route::get('/', 'getAllActivities');
        Route::get('/{id}', 'getActivityByID');
        Route::post('/{id}', 'saveActivity');
        Route::post('/{id}/pay', 'updatePaymentTerm');
        Route::post('/{id}/finish', 'finishActivity');
    });

    Route::controller(ActivityEvaluationController::class)->prefix('activity-evaluation')->group(function () {
        Route::get('/', 'getAllActivityEvaluation')->name('activity-evaluations');
        Route::get('/{id}', 'getActivityEvaluationByID');
        Route::post('/{id}', 'saveActivityEvaluation');
        Route::get('/{id}/eval', 'getEvaluationByID');
    });

    Route::controller(UserController::class)->prefix('user')->group(function () {
        Route::get('/', 'getStaffAndCivitas');
        Route::get('/{id}', 'getUserByID');
    });
});

require __DIR__ . '/settings.php';
require __DIR__ . '/auth.php';
