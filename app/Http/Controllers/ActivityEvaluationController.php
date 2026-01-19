<?php

namespace App\Http\Controllers;

use App\DTO\Request\SubmitActivityEvaluationDTO;
use App\Exports\ActivityEvaluationExport;
use App\Services\ActivityEvaluationService;
use App\Services\UtilService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Maatwebsite\Excel\Facades\Excel;

class ActivityEvaluationController extends Controller
{

    public function __construct(
        private readonly ActivityEvaluationService $activityEvaluationService,
        private readonly UtilService $utilService
    ) {}

    public function getAllActivityEvaluation(Request $request)
    {
        $activityEvaluations = $this->activityEvaluationService->getAllActivityEvaluation($request);
        return Inertia::render('activity-evaluation/index', [
            'activityTab' => $request->tab ?? 'evaluasi',
            'activity_evaluations' => fn() => $activityEvaluations
        ]);
    }

    public function getActivityEvaluationByID(Request $request)
    {
        $activityEvaluation = $this->activityEvaluationService->getActivityEvaluationByID($request->id);
        return Inertia::render('activity-evaluation/detail', ['activity_evaluation' => fn() => $activityEvaluation]);
    }

    public function saveActivityEvaluation(Request $request)
    {
        $validatedRequest = $request->validate([
            'app_id' => 'required|string',
            'evaluator_approver' => 'required|array',
            'evaluator_reviewer' => 'required|array',
            'completion_accuracy' => 'required|numeric',
            'payment_accuracy' => 'required|numeric',
            'coordination_communication' => 'required|numeric',
            'deliverable_quality' => 'required|numeric',
            'notes' => 'required|string',
            'suggestion' => 'required|string',
        ]);

        $evaluator = [
            'approver' => $validatedRequest['evaluator_approver'],
            'reviewer' => $validatedRequest['evaluator_reviewer'],
        ];

        $reviews = [
            'completion_accuracy' => $validatedRequest['completion_accuracy'],
            'payment_accuracy' => $validatedRequest['payment_accuracy'],
            'coordination_communication' => $validatedRequest['coordination_communication'],
            'deliverable_quality' => $validatedRequest['deliverable_quality'],
        ];

        $mappedRequest = [
            'app_id' => $request->app_id,
            'evaluator' => $evaluator,
            'reviews' => $reviews,
            'notes' => $validatedRequest['notes'],
            'suggestion' => $validatedRequest['suggestion'],
            'final_results' => 0,
        ];

        $requestPayloadDTO = SubmitActivityEvaluationDTO::fromRequest($mappedRequest);
        $this->activityEvaluationService->saveActivityEvaluation($requestPayloadDTO);
        return to_route('activity-evaluations');
    }

    public function getEvaluationByID(Request $request)
    {
        $activityEvaluationResult = $this->activityEvaluationService->getActivityAfterEvaluation($request->id);
        return Inertia::render('activity-evaluation/result', ['activity_evaluation_result' =>  fn() => $activityEvaluationResult]);
    }

    public function downloadActivityEvaluation()
    {
        return Excel::download(new ActivityEvaluationExport($this->utilService), 'hasil-evaluasi.xlsx');
    }

    public function generateActivityAfterEvaluationReport(string $app_id)
    {
        return $this->activityEvaluationService->generateActivityAfterEvaluationReport($app_id);
    }
}
