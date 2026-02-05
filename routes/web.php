<?php

use App\Http\Controllers\ActivityController;
use App\Http\Controllers\ActivityEvaluationController;
use App\Http\Controllers\AppNotificationController;
use App\Http\Controllers\CooperativeContractController;
use App\Http\Controllers\DashboardController;
use App\Http\Controllers\FAQController;
use App\Http\Controllers\ProposalSubmissionController;
use App\Http\Controllers\UserController;
use Illuminate\Support\Facades\Route;
use Illuminate\Support\Facades\Storage;

Route::view('mail-template', 'mail-template.revised-proposal-initiator');

Route::middleware(['auth', 'verified', 'keycloak-refresh-token'])->group(function () {
    Route::get('/private/{filename}', function ($filename) {
        $file_path = Storage::disk('local')->path($filename);
        return response()->file($file_path);
    });

    Route::get('/private/{folder}/{filename}', function ($folder, $filename) {
        $file_path = Storage::disk('local')->path($folder . '/' . $filename);
        return response()->file($file_path);
    });


    Route::controller(DashboardController::class)->group(function () {
        Route::get('/', 'getDashboardStats')->name('dashboard');
    });

    Route::controller(AppNotificationController::class)->group(function () {
        Route::post('/notif/{id}/read', 'markNotificationAsRead');
    });

    Route::get('/download-proposal', [ProposalSubmissionController::class, 'downloadProposalSubmission']);
    Route::get('/download-contract', [CooperativeContractController::class, 'downloadCooperativeContract']);
    Route::get('/download-activity', [ActivityController::class, 'downloadActivity']);
    Route::get('/download-activity-payment', [ActivityController::class, 'downloadActivityPayment']);
    Route::get('/download-activity-evaluation', [ActivityEvaluationController::class, 'downloadActivityEvaluation']);
    Route::get('/download-partner-rating', [UserController::class, 'downloadPartnerRating']);

    Route::controller(ProposalSubmissionController::class)->prefix('proposal-submission')->group(function () {
        Route::get('/add', 'showProposalSubmissionForm');
        Route::post('/add', 'addPartnerOrPIC');
        Route::post('/submit', 'submitProposal');
        Route::post('/update', 'updateProposal');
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
        Route::post('/{id}/cancel', 'cancelContract');
        Route::get('/{id}/preview', 'getContractPreview')->name('cooperative-contract-preview');
        Route::get('/{id}/in-review', 'showCooperativeContractInReviewForm');
        Route::post('/{id}/upload', 'uploadDraftContract');
        Route::post('/{id}/upload/{document_id}', 'removeDraftContract');
        Route::post('/{id}/review', 'reviewCooperativeContract');
        Route::get('/{id}/in-finalize', 'showCooperativeContractInFinalizationForm');
        Route::post('/{id}/finalize', 'finalizeCooperativeContract');
    });

    Route::controller(ActivityController::class)->prefix('activity')->group(function () {
        Route::get('/', 'getAllActivities')->name('activities');
        Route::get('/{id}', 'getActivityByID');
        Route::post('/pay', 'updatePaymentTerm');
        Route::post('/{id}/draft', 'saveActivityAsDraft');
        Route::post('/{id}/document/{document_id}', 'removeActivityDocument');
        Route::post('/{id}/finish', 'finishActivity');
        Route::post('/{id}/workItem', 'saveWorkItem');
        Route::delete('{id}/work-item/{work_item_id}', 'deleteWorkItem');
        Route::patch('{id}/work-item/{work_item_id}', 'changeWorkItemStatus');
        Route::post('{id}/work-item/{work_item_id}/attachment', 'insertWorkItemAttachment');
    });

    Route::controller(ActivityEvaluationController::class)->prefix('activity-evaluation')->group(function () {
        Route::get('/', 'getAllActivityEvaluation')->name('activity-evaluations');
        Route::get('/{id}', 'getActivityEvaluationByID');
        Route::post('/{id}', 'saveActivityEvaluation');
        Route::get('/{id}/eval', 'getEvaluationByID');
        Route::get('/{id}/report', 'generateActivityAfterEvaluationReport');
    });

    Route::controller(UserController::class)->prefix('user')->group(function () {
        Route::get('/', 'getUsers')->name('users');
        Route::get('/create', 'getCreateStaffPage')->name('create_staff');
        Route::post('/create', 'createStaff');
        Route::get('/{id}', 'getUserByID')->name('detail');
        Route::get('/partner/{id}', 'getPartnerByID');
        Route::put('/{id}', 'updateUser');
        Route::put('/{id}/delete', 'deleteUser');
    });

    Route::get('/profile', [UserController::class, 'getProfileByID'])->name('profile');
    Route::put('/profile', [UserController::class, 'updatePartner']);
    Route::get('/partner/create', [UserController::class, 'getPartnerPageCreation'])->name('new_partner');
    Route::post('/partner/create', [UserController::class, 'createPartner']);
    Route::post('/partner/{id}/create-pic', [UserController::class, 'addPartnerPIC']);
    Route::put('/pic/{id}/{partner_id}', [UserController::class, 'deletePartnerPIC']);

    Route::get('/faq', [FAQController::class, 'getFaq']);
});

require __DIR__ . '/settings.php';
require __DIR__ . '/auth.php';
