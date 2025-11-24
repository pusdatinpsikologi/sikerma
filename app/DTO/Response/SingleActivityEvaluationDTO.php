<?php

namespace App\DTO\Response;

class SingleActivityEvaluationDTO
{
    public function __construct(
        public readonly string $app_id,
        public readonly string $evaluation_id,
        public readonly string $code,
        public readonly string $name,
        public readonly string $partner_name,
        public readonly string $cooperative_area,
        public readonly string $cooperative_activity,
        public readonly string $cooperative_value,
        public readonly string $start_date,
        public readonly string $end_date,
        public readonly array $documents,
        public readonly string $implementer,
        public readonly string $implementation_results,
        public readonly array $work_lists,
    ) {}

    /**
     * Convert a single model into a DTO.
     */

    public static function fromModel(object $activityEvaluation): ?self
    {
        $activityEvaluation->evaluation_id = $activityEvaluation->evaluation->app_id;
        $activityEvaluation->partner_name = $activityEvaluation->partner->name;
        $activityEvaluation->cooperative_area = $activityEvaluation->cooperativeContract->cooperation_area;
        $activityEvaluation->cooperative_activity = $activityEvaluation->cooperativeContract->cooperation_activity;
        $activityEvaluation->cooperative_value = $activityEvaluation->cooperativeContract->cooperation_value;
        $activityEvaluation->documents = $activityEvaluation->documentations->transform(function ($document) {
            return (object)[
                'app_id' => $document->app_id,
                'file_name' => $document->file_name,
            ];
        })->all();
        $activityEvaluation->implementer = $activityEvaluation->cooperativeContract->implementer;
        $activityEvaluation->implementation_results = $activityEvaluation->evaluation->implementation_results;
        $activityEvaluation->work_lists = $activityEvaluation->lists->transform(function ($list) {
            $list->loadMissing('attachments');
            return (object)[
                'app_id' => $list->app_id,
                'name' => $list->name,
                'status' => $list->status,
                'updated_at' => $list->updated_at,
                'attachment' => $list->attachments->transform(function ($attachment) {
                    return (object)[
                        'app_id' => $attachment->app_id,
                        'file_name' => $attachment->file_name,
                    ];
                })->all(),
            ];
        })->all();

        return new self(
            $activityEvaluation->app_id,
            $activityEvaluation->evaluation_id,
            $activityEvaluation->code,
            $activityEvaluation->name,
            $activityEvaluation->partner_name,
            $activityEvaluation->cooperative_area,
            $activityEvaluation->cooperative_activity,
            $activityEvaluation->cooperative_value,
            $activityEvaluation->start_date,
            $activityEvaluation->end_date,
            $activityEvaluation->documents,
            $activityEvaluation->implementer,
            $activityEvaluation->implementation_results,
            $activityEvaluation->work_lists,
        );
    }
}
