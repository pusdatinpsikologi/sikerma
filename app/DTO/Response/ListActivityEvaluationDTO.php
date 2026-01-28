<?php

namespace App\DTO\Response;


class ListActivityEvaluationDTO
{
    public function __construct(
        public readonly string $app_id,
        public readonly string $code,
        public readonly string $name,
        public readonly string $cooperation_area,
        public readonly string $cooperation_activity,
        public readonly string $start_date,
        public readonly string $end_date,
        public readonly string $partner_name,
        public readonly string $pic_name,
        public readonly string $status,
        public readonly ?string $result,
    ) {}
    /**
     * Convert a single model into a DTO.
     */

    public static function fromModel(object $activityEvaluation): ?self
    {
        return new self(
            $activityEvaluation->app_id,
            $activityEvaluation->code,
            $activityEvaluation->name,
            $activityEvaluation->cooperation_area,
            $activityEvaluation->cooperation_activity,
            $activityEvaluation->start_date,
            $activityEvaluation->end_date,
            $activityEvaluation->partner_name,
            $activityEvaluation->pic_name,
            $activityEvaluation->status,
            $activityEvaluation->result,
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
            $finalResult = $activityEvaluation?->evaluation?->final_result;
            $executor = $activityEvaluation->users()->wherePivot('status', 'executor from original initiator')->first();
            $activityEvaluation->partner_name = $executor->partner->name;
            $activityEvaluation->pic_name = $executor->name;
            $activityEvaluation->result = $finalResult;
            $activityEvaluation->cooperation_area = $activityEvaluation->cooperativeContract->cooperation_area;
            $activityEvaluation->cooperation_activity = $activityEvaluation->cooperativeContract->cooperation_activity;
            return self::fromModel($activityEvaluation);
        }, $activityEvaluations);
    }
}
