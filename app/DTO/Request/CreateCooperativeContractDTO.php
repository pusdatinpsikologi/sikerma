<?php

namespace App\DTO\Request;

class CreateCooperativeContractDTO
{
    public function __construct(
        public readonly string $approved_proposal_id,
        public readonly string $cooperation_area,
        public readonly string $cooperation_activity,
        public readonly string $finalization_deadline,
        public readonly string $cooperation_name,
        public readonly string $cooperation_scope,
        public readonly string $cooperation_period_in_numeric,
        public readonly string $cooperation_period_in_text,
        public readonly string $start_contract,
        public readonly string $end_contract,
        public readonly string $undersigned_parties_from_university,
        public readonly string $university_position,
        public readonly string $undersigned_parties_from_partner,
        public readonly string $partner_position,
        public readonly ?array $partners,
        public readonly array $draft_contract,
        public readonly string $contract_type,
        public readonly string $funding_type,
        public readonly ?string $cooperation_value,
        public readonly ?array $payment_terms,
    ) {}


    public static function fromRequest(array $request): self
    {
        return new self(
            $request['approved_proposal_id'],
            $request['cooperation_area'],
            $request['cooperation_activity'],
            $request['finalization_deadline'],
            $request['cooperation_name'],
            $request['cooperation_scope'],
            $request['cooperation_period_in_numeric'],
            $request['cooperation_period_in_text'],
            $request['start_contract'],
            $request['end_contract'],
            $request['undersigned_parties_from_university'],
            $request['university_position'],
            $request['undersigned_parties_from_partner'],
            $request['partner_position'],
            $request['partners'] ?? null,
            $request['draft_contract'],
            $request['contract_type'],
            $request['funding_type'],
            $request['cooperation_value'],
            $request['payment_terms'],
        );
    }
}
