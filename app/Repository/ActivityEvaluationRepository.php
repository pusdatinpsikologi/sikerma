<?php

namespace App\Repository;

use App\DTO\Request\SubmitActivityEvaluationDTO;
use App\Models\Activity;
use App\Models\ActivityEvaluation;

class ActivityEvaluationRepository
{
    /**
     * Create a new class instance.
     */
    public function __construct() {}

    public function getAllActivityEvaluation(): array
    {
        return Activity::with(['users', 'cooperativeContract', 'evaluation'])
            ->select([
                'id',
                'app_id',
                'cooperative_contract_id',
                'code',
                'name',
                'start_date',
                'end_date',
                'status'
            ])->get()
            ->all();
    }

    public function getActivityEvaluationByID(string $app_id): Activity
    {
        return Activity::with(['users', 'cooperativeContract', 'evaluation', 'partner'])
            ->where('app_id', $app_id)
            ->select(
                'id',
                'app_id',
                'partner_id',
                'cooperative_contract_id',
                'code',
                'name',
                'start_date',
                'end_date',
                'status'
            )
            ->first();
    }

    public function saveActivityEvaluation(SubmitActivityEvaluationDTO $dto): ActivityEvaluation
    {
        $activity_evaluation = ActivityEvaluation::whereCuid($dto->app_id)->first();
        $activity_evaluation->update([
            'implementation_results' => $dto->implementation_result,
            'evaluator' => $dto->evaluator,
            'reviews' => $dto->reviews,
            'notes' => $dto->notes,
            'suggestions' => $dto->suggestion,
            'updated_by' => auth()->guard('web')->user()->email,
        ]);
        return $activity_evaluation;
    }
}
