<?php

namespace App\DTO\Response;

class FinalContractDTO
{
    public function __construct(
        public readonly string $app_id,
        public readonly string $code,
        public readonly string $created_at,
        public readonly string $latest_status,
        public readonly string $cooperation_area,
        public readonly string $cooperation_activity,
        public readonly string $cooperation_name,
        public readonly string $cooperation_scope,
        public readonly string $cooperation_period_in_numeric,
        public readonly string $cooperation_period_in_text,
        public readonly string $start_date,
        public readonly string $end_date,
        public readonly ?string $cooperation_value,
        public readonly string $funding_type,
        public readonly string $undersigned_parties_from_university,
        public readonly string $university_position,
        public readonly string $undersigned_parties_from_partner,
        public readonly string $partner_position,
        public readonly array $partners,
        public readonly array $documents,
        public readonly array $payment_terms,
    ) {}

    /**
     * Convert a single model into a DTO.
     */
    public static function fromModel(object $cooperativeContract): ?self
    {
        $partners = $cooperativeContract->users()->wherePivot('status', 'executor from original initiator')->get();
        $cooperativeContract->partners = $partners->transform(function ($partner) {
            return (object)[
                'app_id' => $partner->app_id,
                'name' => $partner->name,
                'email' => $partner->email,
            ];
        })->all();

        $cooperativeContract->documents = $cooperativeContract->documents->transform(function ($document) {
            return (object)[
                'app_id' => $document->app_id,
                'status' => $document->status,
                'version_name' => $document->version_name,
                'url' => $document->url,
                'notes' => $document->notes,
                'created_at' => $document->created_at,
            ];
        })->all();

        $cooperativeContract->payment_terms = $cooperativeContract->paymentTerms()->get()->transform(function ($payment) {
            return (object)[
                'app_id' => $payment->app_id,
                'amount' => $payment->amount,
                'due_date' => $payment->due_date,
            ];
        })->all();

        return new self(
            $cooperativeContract->app_id,
            $cooperativeContract->code,
            $cooperativeContract->created_at,
            $cooperativeContract->latest_status,
            $cooperativeContract->cooperation_area,
            $cooperativeContract->cooperation_activity,
            $cooperativeContract->cooperation_name,
            $cooperativeContract->cooperation_scope,
            $cooperativeContract->cooperation_period_in_numeric,
            $cooperativeContract->cooperation_period_in_text,
            $cooperativeContract->start_date,
            $cooperativeContract->end_date,
            $cooperativeContract->cooperation_value,
            $cooperativeContract->funding_type,
            $cooperativeContract->undersigned_parties_from_university,
            $cooperativeContract->university_position,
            $cooperativeContract->undersigned_parties_from_partner,
            $cooperativeContract->partner_position,
            $cooperativeContract->partners,
            $cooperativeContract->documents,
            $cooperativeContract->payment_terms,
        );
    }
}
