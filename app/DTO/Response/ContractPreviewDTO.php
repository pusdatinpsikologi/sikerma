<?php

namespace App\DTO\Response;

use App\Models\User;

class ContractPreviewDTO
{
    public function __construct(
        public readonly string $app_id,
        public readonly ?string $reference_number,
        public readonly string $created_at,
        public readonly string $latest_status,
        public readonly string $cooperation_area,
        public readonly string $cooperation_activity,
        public readonly string $cooperation_name,
        public readonly string $cooperation_scope,
        public readonly string $cooperation_period_in_numeric,
        public readonly string $cooperation_period_in_text,
        public readonly string $funding_type,
        public readonly ?string $cooperation_value,
        public readonly string $start_date,
        public readonly string $end_date,
        public readonly string $undersigned_parties_from_university,
        public readonly string $university_position,
        public readonly string $undersigned_parties_from_partner,
        public readonly string $partner_position,
        public readonly ?string $implementer,
        public readonly ?string $pic_implementer,
        public readonly ?array $partners,
        public readonly ?array $documents,
        public readonly ?array $payment_terms,
        public readonly ?string $activity_id
    ) {}

    /**
     * Convert a single model into a DTO.
     */
    public static function fromModel(object $cooperativeContract): ?self
    {
        $cooperativeContract->partners = $cooperativeContract->proposalSubmission->personInCharges->transform(function ($pic) {
            return (object)[
                'pic_id' => $pic->app_id,
                'pic_name' => $pic->name,
                'partner_name' => $pic->partner->name,
                'email' => $pic->email,
                'partner_type' => $pic->partner->category,
                'pic_occupation' => $pic->occupation,
                'pic_phone_number' => $pic->phone_number,
            ];
        })->all();

        $cooperativeContract->payment_terms = $cooperativeContract->paymentTerms->transform(function ($paymentTerm) {
            return (object)[
                'app_id' => $paymentTerm->app_id,
                'amount' => $paymentTerm->amount,
                'due_date' => $paymentTerm->due_date,
                'created_at' => $paymentTerm->created_at,
            ];
        })->all();


        $cooperativeContract->documents = $cooperativeContract->documents->transform(function ($document) {
            $uploader = User::whereEmail($document->created_by)->first();
            return (object)[
                'app_id' => $document->app_id,
                'status' => $document->status,
                'name' => $document->name,
                'version_name' => $document->version_name,
                'url' => $document->url,
                'notes' => $document->notes,
                'created_at' => $document->created_at,
                'created_by' => $uploader?->name,
                'email' => $uploader?->email,
            ];
        })->all();

        $cooperativeContract->activity_id = $cooperativeContract->activities?->first()?->app_id;

        return new self(
            $cooperativeContract->app_id,
            $cooperativeContract->reference_number,
            $cooperativeContract->created_at,
            $cooperativeContract->latest_status,
            $cooperativeContract->cooperation_area,
            $cooperativeContract->cooperation_activity,
            $cooperativeContract->cooperation_name,
            $cooperativeContract->cooperation_scope,
            $cooperativeContract->cooperation_period_in_numeric,
            $cooperativeContract->cooperation_period_in_text,
            $cooperativeContract->funding_type,
            $cooperativeContract->cooperation_value,
            $cooperativeContract->start_date,
            $cooperativeContract->end_date,
            $cooperativeContract->undersigned_parties_from_university,
            $cooperativeContract->university_position,
            $cooperativeContract->undersigned_parties_from_partner,
            $cooperativeContract->partner_position,
            $cooperativeContract->implementer,
            $cooperativeContract->pic_implementer,
            $cooperativeContract?->partners,
            $cooperativeContract?->documents,
            $cooperativeContract?->payment_terms,
            $cooperativeContract?->activity_id,
        );
    }
}
