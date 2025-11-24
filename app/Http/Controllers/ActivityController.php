<?php

namespace App\Http\Controllers;

use App\DTO\Request\SaveActivityDTO;
use App\DTO\Request\UpdatePaymentTermDTO;
use App\Services\ActivityService;
use App\Services\UtilService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ActivityController extends Controller
{
    public function __construct(
        private readonly ActivityService $activityService,
        private readonly UtilService $utilService
    ) {}

    public function getAllActivities()
    {
        $activities = $this->activityService->getAllActivities();
        return Inertia::render('activity/index', ['activities' => $activities]);
    }

    public function getActivityByID(Request $request)
    {
        $activity = $this->activityService->getActivityByID($request->id);
        return Inertia::render('activity/detail', ['activity' => $activity]);
    }

    public function saveActivity(Request $request)
    {
        $validatedRequest = $request->validate([
            'documents' => 'required|array',
            'documents.*.app_id' => 'required|string',
            'documents.*.file' => 'required|file',

            'work_lists' => 'nullable|array',
        ]);

        $mappedDocuments = array_map(function ($document) {
            $file = $document['file'];
            $url = $this->utilService->saveDocument($document['file'], 'activity-document');
            return [
                'file_name' => $file->getClientOriginalName(),
                'mime_type' => $file->getClientMimeType(),
                'size' => $file->getSize(),
                'url' => $url,
            ];
        }, $validatedRequest['documents']);

        $mappedWorkLists = array_map(function ($workList) {
            return [
                'name' => $workList['name'],
                'status' => $workList['status'],
                'updated_at' => $workList['updated_at'],
                'attachment' => $workList['attachment'],
            ];
        }, $validatedRequest['work_lists']);

        $mappedValidRequest = [
            'app_id' => $request->app_id,
            'documents' => $mappedDocuments,
            'work_lists' => $mappedWorkLists,
        ];

        $requestPayloadDTO = SaveActivityDTO::fromRequest($mappedValidRequest);
        $this->activityService->saveActivity($requestPayloadDTO);
    }

    public function updatePaymentTerm(Request $request)
    {
        $validatedRequest = $request->validate([
            'app_id' => 'required|string',
            'nominal' => 'required',
            'proof_of_payment' => 'required|file',
        ]);

        $validatedRequest['proof_of_payment'] = $this->utilService->saveDocument($validatedRequest['proof_of_payment'], 'payment-term');

        $requestPayloadDTO = UpdatePaymentTermDTO::fromRequest($validatedRequest);
        $this->activityService->updatePaymentTerm($requestPayloadDTO);
    }

    public function finishActivity(Request $request)
    {
        $validatedRequest = $request->validate([
            'app_id' => 'required|string',
        ]);
        $this->activityService->finishActivity($validatedRequest['app_id']);
        return to_route('activity-evaluations');
    }
}
