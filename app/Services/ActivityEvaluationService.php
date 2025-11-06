<?php

namespace App\Services;

use App\DTO\Response\ListActivityEvaluationDTO;
use App\Repository\ActivityEvaluationRepository;

class ActivityEvaluationService
{
    /**
     * Create a new class instance.
     */
    public function __construct(private readonly ActivityEvaluationRepository $activityEvaluationRepository) {}

    public function getAllActivityEvaluation(): array
    {
        $activityEvaluations = $this->activityEvaluationRepository->getAllActivityEvaluation();
        return ListActivityEvaluationDTO::fromCollection($activityEvaluations);
    }
}
