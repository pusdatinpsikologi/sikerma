<?php

namespace App\Services;

use App\DTO\Request\SaveWorkItemDTO;
use App\DTO\Request\SubmitActivityEvaluationDTO;
use App\DTO\Response\ListActivityEvaluationDTO;
use App\DTO\Response\SingleActivityAfterEvaluationDTO;
use App\DTO\Response\SingleActivityEvaluationDTO;
use App\Models\Activity;
use App\Models\ActivityEvaluation;
use App\Repository\ActivityEvaluationRepository;
use Illuminate\Http\Request;

class ActivityEvaluationService
{
    /**
     * Create a new class instance.
     */
    public function __construct(private readonly ActivityEvaluationRepository $activityEvaluationRepository) {}

    public function getAllActivityEvaluation(Request $request): array
    {
        $activityEvaluations = $this->activityEvaluationRepository->getAllActivityEvaluation($request);
        return ListActivityEvaluationDTO::fromCollection($activityEvaluations);
    }

    public function getActivityEvaluationByID(string $app_id): SingleActivityEvaluationDTO
    {
        $activityEvaluation = $this->activityEvaluationRepository->getActivityEvaluationByID($app_id);
        return SingleActivityEvaluationDTO::fromModel($activityEvaluation);
    }

    public function saveActivityEvaluation(SubmitActivityEvaluationDTO $dto): ActivityEvaluation
    {
        $dto->final_results = array_sum($dto->reviews) / 4;
        return $this->activityEvaluationRepository->saveActivityEvaluation($dto);
    }

    public function getActivityAfterEvaluation(string $evaluation_id): SingleActivityAfterEvaluationDTO
    {
        $activityEvaluation = $this->activityEvaluationRepository->getActivityEvaluationByID($evaluation_id);
        return SingleActivityAfterEvaluationDTO::fromModel($activityEvaluation);
    }
}
