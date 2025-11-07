<?php

namespace App\Http\Controllers;

use App\DTO\Request\SubmitActivityEvaluationDTO;
use App\Services\ActivityEvaluationService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ActivityEvaluationController extends Controller
{

    public function __construct(
        private readonly ActivityEvaluationService $activityEvaluationService
    ) {}

    public function getAllActivityEvaluation()
    {
        $activityEvaluations = $this->activityEvaluationService->getAllActivityEvaluation();
        return Inertia::render('activity-evaluation/index', ['activity_evaluations' => $activityEvaluations]);
    }

    public function getActivityEvaluationByID(Request $request)
    {
        $activityEvaluation = $this->activityEvaluationService->getActivityEvaluationByID($request->id);
        return Inertia::render('activity-evaluation/detail', ['activity_evaluation' => $activityEvaluation]);
    }

    public function saveActivityEvaluation(Request $request)
    {
        $validatedRequest = $request->validate([
            'app_id' => 'required|string',
            'implementation_result' => 'required|string',
            'evaluator_approver' => 'required|array',
            'evaluator_reviewer' => 'required|array',
            'commpletion_accuracy' => 'required|numeric',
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
            'commpletion_accuracy' => $validatedRequest['commpletion_accuracy'],
            'payment_accuracy' => $validatedRequest['payment_accuracy'],
            'coordination_communication' => $validatedRequest['coordination_communication'],
            'deliverable_quality' => $validatedRequest['deliverable_quality'],
        ];

        $mappedRequest = [
            'app_id' => $request->app_id,
            'implementation_result' => $validatedRequest['implementation_result'],
            'evaluator' => $evaluator,
            'reviews' => $reviews,
            'notes' => $validatedRequest['notes'],
            'suggestion' => $validatedRequest['suggestion'],
        ];

        $requestPayloadDTO = SubmitActivityEvaluationDTO::fromRequest($mappedRequest);
        $this->activityEvaluationService->saveActivityEvaluation($requestPayloadDTO);
        return to_route('activity-evaluations');
    }

    public function getEvaluationByID(Request $request)
    {
        $activityEvaluationResult = $this->activityEvaluationService->getActivityAfterEvaluation($request->id);
        return Inertia::render('activity-evaluation/result', ['activity_evaluation_result' => $activityEvaluationResult]);
    }
}
