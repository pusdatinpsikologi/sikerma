<?php

namespace App\DTO\Response;

class DetailApprovedProposalDTO
{
    public function __construct(
        public readonly string $app_id,
        public readonly string $code,
        public readonly string $initiator_name,
        public readonly string $cooperation_name,
        public readonly array $partners,
        public readonly string $cooperation_area,
        public readonly string $cooperation_activity,
        public readonly string $submission_response_deadline,
        public readonly string $cooperation_scope,
        public readonly string $cooperation_period_in_numeric,
        public readonly string $cooperation_period_in_text,
        public readonly ?string $draft_contract,
        public readonly ?string $contract_type,
        public readonly string $funding_type,
        public readonly ?string $cooperation_value,
    ) {}

    public static function fromModel(object $proposal): ?self
    {
        $proposal_initiator = $proposal->loadMissing('users');
        $initiator = $proposal_initiator->users[0];
        $proposal->partners = $proposal->personInCharges->transform(function ($pic) {
            return (object)[
                'app_id' => $pic->app_id,
                'name' => $pic->name,
                'partner_name' => $pic->partner->name,
                'email' => $pic->email,
            ];
        })->all();
        $proposal->initiator_name = $initiator->name;

        return new self(
            $proposal->app_id,
            $proposal->code,
            $initiator->name,
            $proposal->cooperation_name,
            $proposal->partners,
            $proposal->cooperation_area,
            $proposal->cooperation_activity,
            $proposal->submission_response_deadline,
            $proposal->cooperation_scope,
            $proposal->cooperation_period_in_numeric,
            $proposal->cooperation_period_in_text,
            $proposal->draft_contract,
            $proposal->contract_type,
            $proposal->funding_type,
            $proposal->cooperation_value,
        );
    }
}
