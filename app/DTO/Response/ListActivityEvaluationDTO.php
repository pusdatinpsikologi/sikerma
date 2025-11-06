<?php

namespace App\DTO\Response;


class ListActivityEvaluationDTO
{
    public function __construct(
        public readonly array $activity,
    ) {}
    /**
     * Convert a single model into a DTO.
     */

    public static function fromModel(object $activityEvaluation): ?self
    {
        return new self(
            $activityEvaluation->activity,
        );
    }

    /**
     * Convert an array of models into DTOs.
     *
     * @param array $activityEvaluations
     * @return self[]
     */
    public static function fromCollection(array $activityEvaluations): ?array
    {
        return array_map(function ($activityEvaluation) {
            $finalResult = $activityEvaluation->evaluation->final_result;
            $executor = $activityEvaluation->users()->wherePivot('status', 'executor from original initiator')->first();
            $activityEvaluation->activity = [
                'app_id' => $activityEvaluation->app_id,
                'code' => $activityEvaluation->code,
                'name' => $activityEvaluation->name,
                'start_date' => $activityEvaluation->start_date,
                'end_date' => $activityEvaluation->end_date,
                'partner_name' => $executor->partner->name,
                'pic_name' => $executor->name,
                'status' => $activityEvaluation->status,
                'result' => $finalResult,
            ];
            return self::fromModel($activityEvaluation);
        }, $activityEvaluations);
    }
}
