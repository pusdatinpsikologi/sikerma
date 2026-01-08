<?php

namespace App\DTO\Response;


class SingleCooperativeContractDTO
{
    public function __construct(
        public readonly string $code,
        public readonly string $cooperation_area,
        public readonly string $cooperation_activity,
        public readonly string $finalization_deadline,
        public readonly string $cooperation_name,
        public readonly string $cooperation_scope,
        public readonly string $cooperation_period_in_numeric,
        public readonly string $cooperation_period_in_text,
        public readonly ?string $start_contract,
        public readonly ?string $end_contract,
        public readonly string $undersigned_parties_from_university,
        public readonly string $university_position,
        public readonly string $undersigned_parties_from_partner,
        public readonly string $partner_position,
        public readonly ?string $draft_contract,
        public readonly ?string $contract_type,
        public readonly string $funding_type,
        public readonly ?string $cooperation_value,
        public readonly ?array $payment_terms,
        public readonly ?string $latest_status,
        public readonly ?string $created_by,
    ) {}

    /**
     * Convert a single model into a DTO.
     */
    public static function fromModel(object $cooperativeContract): ?self
    {
        return new self(
            $cooperativeContract->code,
            $cooperativeContract->cooperation_area,
            $cooperativeContract->cooperation_activity,
            $cooperativeContract->finalization_deadline,
            $cooperativeContract->cooperation_name,
            $cooperativeContract->cooperation_scope,
            $cooperativeContract->cooperation_period_in_numeric,
            $cooperativeContract->cooperation_period_in_text,
            $cooperativeContract->start_contract,
            $cooperativeContract->end_contract,
            $cooperativeContract->undersigned_parties_from_university,
            $cooperativeContract->university_position,
            $cooperativeContract->undersigned_parties_from_partner,
            $cooperativeContract->partner_position,
            $cooperativeContract->draft_contract,
            $cooperativeContract->contract_type,
            $cooperativeContract->funding_type,
            $cooperativeContract->cooperation_value,
            $cooperativeContract->payment_terms,
            $cooperativeContract->latest_status,
            $cooperativeContract->created_by,
        );
    }
}
