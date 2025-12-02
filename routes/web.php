<?php

use App\Http\Controllers\ActivityController;
use App\Http\Controllers\ActivityEvaluationController;
use App\Http\Controllers\CooperativeContractController;
use App\Http\Controllers\ProposalSubmissionController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;


Route::view('mail-template', 'mail-template.revised-proposal-initiator');

Route::middleware(['auth', 'verified'])->group(function () {
    Route::get('/private/{folder}/{filename}', function ($folder, $filename) {
        $file_path = Storage::disk('local')->path($folder . '/' . $filename);
        return response()->file($file_path);
    });

    Route::get('/', function () {
        return Inertia::render('dashboard');
    })->name('dashboard');

    Route::controller(ProposalSubmissionController::class)->prefix('proposal-submission')->group(function () {
        Route::get('/add', 'showProposalSubmissionForm');
        Route::post('/add', 'addPartnerOrPIC');
        Route::post('/submit', 'submitProposal');
        Route::put('/submit', 'updateProposal');
        Route::get('/{id}', 'getProposalSubmissionByID')->name('proposal-detail');
        Route::get('/{id}/preview', 'getProposalSubmissionPreviewByID')->name('proposal-preview');
        Route::get('/{id}/edit', 'showProposalSubmissionFormForEdit')->name('proposal-edit');
        Route::post('/{id}/cancel', 'cancelProposal');
        Route::post('/{id}/review', 'reviewProposal');
    });

    Route::controller(CooperativeContractController::class)->prefix('cooperative-contract')->group(function () {
        Route::get('/{id}/add', 'showCooperativeContractForm');
        Route::post('/add', 'addCooperativeContract');
        Route::get('/', 'getAllCooperativeContracts')->name('cooperative-contracts');
        Route::get('/download', 'downloadContract');
        Route::get('/{id}/preview', 'getContractPreview')->name('cooperative-contract-preview');
        Route::get('/{id}/in-review', 'showCooperativeContractInReviewForm');
        Route::post('/{id}/upload', 'uploadDraftContract');
        Route::post('/{id}/review', 'reviewCooperativeContract');
        Route::get('/{id}/in-finalize', 'showCooperativeContractInFinalizationForm');
        Route::post('/{id}/finalize', 'finalizeCooperativeContract');
        Route::get('/{id}/final', 'getFinalContractByID');
    });

    Route::controller(ActivityController::class)->prefix('activity')->group(function () {
        Route::get('/', 'getAllActivities');
        Route::get('/{id}', 'getActivityByID');
        Route::post('/{id}/save', 'saveActivity');
        Route::post('/pay', 'updatePaymentTerm');
        Route::post('/{id}/finish', 'finishActivity');
    });

    Route::controller(ActivityEvaluationController::class)->prefix('activity-evaluation')->group(function () {
        Route::get('/', 'getAllActivityEvaluation')->name('activity-evaluations');
        Route::get('/{id}', 'getActivityEvaluationByID');
        Route::post('/{id}', 'saveActivityEvaluation');
        Route::get('/{id}/eval', 'getEvaluationByID');
    });

    Route::controller(UserController::class)->prefix('user')->group(function () {
        Route::get('/', 'getUsers');
        Route::get('/{id}', 'getUserByID')->name('detail');
        Route::get('/partner/{id}', 'getPartnerByID');
    });
});

require __DIR__ . '/settings.php';
require __DIR__ . '/auth.php';
