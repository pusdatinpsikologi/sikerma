<?php

namespace App\Http\Controllers;

use App\DTO\Request\SaveActivityDraftDTO;
use App\DTO\Request\SaveActivityDTO;
use App\DTO\Request\SaveWorkItemDTO;
use App\DTO\Request\UpdatePaymentTermDTO;
use App\Exports\ActivityExport;
use App\Exports\ActivityPaymentExport;
use App\Services\ActivityService;
use App\Services\UtilService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Maatwebsite\Excel\Facades\Excel;

class ActivityController extends Controller
{
    public function __construct(
        private readonly ActivityService $activityService,
        private readonly UtilService $utilService
    ) {}

    public function getAllActivities(Request $request)
    {
        $activities = $this->activityService->getAllActivities($request);
        return Inertia::render('activity/index', ['activities' => $activities]);
    }

    public function getActivityByID(Request $request)
    {
        $activity = $this->activityService->getActivityByID($request->id);
        return Inertia::render('activity/detail', ['activity' => $activity]);
    }

    public function saveActivityAsDraft(Request $request, string $id)
    {
        $validatedRequest = $request->validate([
            'implementation_results' => 'nullable|string',
            'documents' => 'nullable|array',
            'documents.*.app_id' => 'nullable|string',
            'documents.*.file' => 'nullable|file',
        ]);

        $mappedDocuments = [];
        if (count($validatedRequest['documents']) > 0) {
            $mappedDocuments = array_map(function ($document) {
                $file = $document['file'];
                $url = $this->utilService->saveDocument($document['file'], 'activity-document');
                return [
                    'name' => $file->getClientOriginalName(),
                    'mime_type' => $file->getClientMimeType(),
                    'size' => $file->getSize(),
                    'url' => $url,
                ];
            }, $validatedRequest['documents']);
        }

        $mappedValidRequest = [
            'app_id' => $id,
            'implementation_results' => $validatedRequest['implementation_results'],
            'documents' => $mappedDocuments,
        ];

        $requestPayloadDTO = SaveActivityDraftDTO::fromRequest($mappedValidRequest);
        $this->activityService->saveActivityAsDraft($requestPayloadDTO);
    }

    public function removeActivityDocument(string $_, string $document_id)
    {
        $this->activityService->removeActivityDocument($document_id);
    }

    public function finishActivity(Request $request, string $id)
    {
        $validatedRequest = $request->validate([
            'work_lists' => 'required|array',
            'implementation_results' => 'required|string',
        ]);

        $mappedWorkLists = array_map(function ($workList) {
            return [
                'app_id' => $workList['app_id'],
                'name' => $workList['name'],
                'status' => $workList['status'],
                'updated_at' => $workList['updated_at'],
                'attachment' => $workList['attachment'] ?? null,
            ];
        }, $validatedRequest['work_lists']);

        $mappedValidRequest = [
            'app_id' => $id,
            'work_lists' => $mappedWorkLists,
            'implementation_results' => $validatedRequest['implementation_results'],
        ];

        $requestPayloadDTO = SaveActivityDTO::fromRequest($mappedValidRequest);
        $this->activityService->finishActivity($requestPayloadDTO);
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

    public function saveWorkItem(Request $request, string $activity_id)
    {
        $validatedRequest = $request->validate([
            'app_id' => 'required|string',
            'name' => 'required|string',
            'status' => 'required|string',
            'updated_at' => 'required|string',
            'attachment' => 'nullable|array',
        ]);

        $requestPayloadDTO = SaveWorkItemDTO::fromRequest($validatedRequest);
        $this->activityService->saveWorkItem($requestPayloadDTO, $activity_id);
    }

    public function deleteWorkItem(string $_, string $work_item_id)
    {
        $this->activityService->deleteWorkItem($work_item_id);
    }

    public function changeWorkItemStatus(string $_, string $work_item_id, Request $request)
    {
        $this->activityService->changeWorkItemStatus($work_item_id, $request->status);
    }

    public function insertWorkItemAttachment(string $_, string $work_item_id, Request $request)
    {
        $validatedRequest = $request->validate([
            'attachment' => 'required|file',
        ]);

        $mappedDocuments = [
            'name' => $validatedRequest['attachment']->getClientOriginalName(),
            'mime_type' => $validatedRequest['attachment']->getClientMimeType(),
            'size' => $validatedRequest['attachment']->getSize(),
            'url' => $this->utilService->saveDocument($validatedRequest['attachment'], 'activity-work-attachment'),
        ];
        $this->activityService->insertWorkItemAttachment($work_item_id, $mappedDocuments);
    }

    public function downloadActivity()
    {
        return Excel::download(new ActivityExport($this->utilService), 'daftar-kegiatan.xlsx');
    }

    public function downloadActivityPayment()
    {
        return Excel::download(new ActivityPaymentExport($this->utilService), 'pembayaran-kegiatan.xlsx');
    }
}
