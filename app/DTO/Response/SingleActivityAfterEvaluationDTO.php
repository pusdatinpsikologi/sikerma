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
        public readonly string $partner_pic,
        public readonly string $implementation_result,
        public readonly string $partner_category,
        public readonly string $pic_occupation,
        public readonly string $pic_phone_number,
        public readonly string $pic_email,
        public readonly array $evaluator,
        public readonly array $reviews,
        public readonly string $notes,
        public readonly string $suggestions,
    ) {}

    /**
     * Convert a single model into a DTO.
     */

    public static function fromModel(object $activityEvaluation): ?self
    {
        $executor = $activityEvaluation->users()->wherePivot('status', 'executor from original initiator')->first();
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
        $activityEvaluation->partner_pic = $executor->name;
        $activityEvaluation->implementation_result = $activityEvaluation->evaluation->implementation_results;
        $activityEvaluation->partner_category = $activityEvaluation->partner->category;
        $activityEvaluation->pic_occupation = $executor->occupation;
        $activityEvaluation->pic_phone_number = $executor->phone_number;
        $activityEvaluation->pic_email = $executor->email;
        $activityEvaluation->evaluator = $activityEvaluation->evaluation->evaluator;
        $activityEvaluation->reviews = $activityEvaluation->evaluation->reviews;
        $activityEvaluation->notes = $activityEvaluation->evaluation->notes;
        $activityEvaluation->suggestions = $activityEvaluation->evaluation->suggestions;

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
            $activityEvaluation->partner_pic,
            $activityEvaluation->implementation_result,
            $activityEvaluation->partner_category,
            $activityEvaluation->pic_occupation,
            $activityEvaluation->pic_phone_number,
            $activityEvaluation->pic_email,
            $activityEvaluation->evaluator,
            $activityEvaluation->reviews,
            $activityEvaluation->notes,
            $activityEvaluation->suggestions,
        );
    }
}
