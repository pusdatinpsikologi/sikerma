<?php

namespace App\DTO\Response;

class SingleActivityAfterEvaluationDTO
{
    public function __construct(
        public readonly string $app_id,
        public readonly string $code,
        public readonly string $name,
        public readonly string $partner_name,
        public readonly string $cooperative_area,
        public readonly string $cooperative_activity,
        public readonly string $cooperative_value,
        public readonly string $start_date,
        public readonly string $end_date,
        public readonly array $documents,
        public readonly ?string $final_result,
        public readonly string $refence_number,
        public readonly string $cooperation_name,
        public readonly string $cooperation_scope,
        public readonly string $cooperation_period_in_numeric,
        public readonly string $cooperation_period_in_text,
        public readonly string $implementation_results,
        public readonly string $partner_category,
        public readonly array $evaluator,
        public readonly array $reviews,
        public readonly string $notes,
        public readonly string $suggestions,
        public readonly string $implementer,
        public readonly array $work_lists,
        public readonly array $pic
    ) {}

    /**
     * Convert a single model into a DTO.
     */

    public static function fromModel(object $activityEvaluation): ?self
    {
        $executor = $activityEvaluation->users()->wherePivot('status', 'executor from original initiator')->get();
        $activityEvaluation->partner_name = $activityEvaluation->partner->name;
        $activityEvaluation->cooperative_area = $activityEvaluation->cooperativeContract->cooperation_area;
        $activityEvaluation->cooperative_activity = $activityEvaluation->cooperativeContract->cooperation_activity;
        $activityEvaluation->cooperative_value = $activityEvaluation->cooperativeContract->cooperation_value;
        $activityEvaluation->documents = $activityEvaluation->documentations->transform(function ($document) {
            return (object)[
                'app_id' => $document->app_id,
                'file_name' => $document->file_name,
                'mime_type' => $document->mime_type,
                'size' => $document->size,
                'url' => $document->url,
                'created_at' => $document->created_at,
            ];
        })->all();
        $activityEvaluation->final_result = $activityEvaluation->evaluation->final_result;
        $activityEvaluation->refence_number = $activityEvaluation->cooperativeContract->reference_number;
        $activityEvaluation->cooperation_name = $activityEvaluation->cooperativeContract->cooperation_name;
        $activityEvaluation->cooperation_scope = $activityEvaluation->cooperativeContract->cooperation_scope;
        $activityEvaluation->cooperation_period_in_numeric = $activityEvaluation->cooperativeContract->cooperation_period_in_numeric;
        $activityEvaluation->cooperation_period_in_text = $activityEvaluation->cooperativeContract->cooperation_period_in_text;
        $activityEvaluation->implementation_results = $activityEvaluation->evaluation->implementation_results;
        $activityEvaluation->partner_category = $activityEvaluation->partner->category;
        $activityEvaluation->evaluator = $activityEvaluation->evaluation->evaluator;
        $activityEvaluation->reviews = $activityEvaluation->evaluation->reviews;
        $activityEvaluation->notes = $activityEvaluation->evaluation->notes;
        $activityEvaluation->suggestions = $activityEvaluation->evaluation->suggestions;
        $activityEvaluation->implementer = $activityEvaluation->cooperativeContract->implementer;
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

        $activityEvaluation->pic = $executor->transform(function ($user) {
            return (object) [
                'app_id' => $user->app_id,
                'email' => $user->email,
                'name' => $user->name,
                'occupation' => $user->occupation,
                'phone_number' => $user->phone_number,
            ];
        })->all();

        return new self(
            $activityEvaluation->app_id,
            $activityEvaluation->code,
            $activityEvaluation->name,
            $activityEvaluation->partner_name,
            $activityEvaluation->cooperative_area,
            $activityEvaluation->cooperative_activity,
            $activityEvaluation->cooperative_value,
            $activityEvaluation->start_date,
            $activityEvaluation->end_date,
            $activityEvaluation->documents,
            $activityEvaluation->final_result,
            $activityEvaluation->refence_number,
            $activityEvaluation->cooperation_name,
            $activityEvaluation->cooperation_scope,
            $activityEvaluation->cooperation_period_in_numeric,
            $activityEvaluation->cooperation_period_in_text,
            $activityEvaluation->implementation_results,
            $activityEvaluation->partner_category,
            $activityEvaluation->evaluator,
            $activityEvaluation->reviews,
            $activityEvaluation->notes,
            $activityEvaluation->suggestions,
            $activityEvaluation->implementer,
            $activityEvaluation->work_lists,
            $activityEvaluation->pic
        );
    }
}
