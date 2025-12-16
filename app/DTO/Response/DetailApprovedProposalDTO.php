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
        public readonly ?string $contract_type,
        public readonly string $funding_type,
        public readonly ?string $cooperation_value,
        public readonly ?array $draft_contract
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

        $draft_contract = $proposal->listOfDocuments->where('type', 'cooperative draft contract');
        if ($draft_contract->isNotEmpty()) {
            $existing_draft_contract = $draft_contract->first();
            $draft_contract = (object)[
                'app_id' => $existing_draft_contract->app_id,
                'name' => $existing_draft_contract->name,
                'mime_type' => $existing_draft_contract->mime_type,
                'size' => $existing_draft_contract->size,
                'url' => $existing_draft_contract->url,
                'type' => $existing_draft_contract->type,
                'created_at' => $existing_draft_contract->created_at,
            ];
        } else {
            $draft_contract = null;
        }
        $proposal->draft_contract = $draft_contract;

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
            $proposal->contract_type,
            $proposal->funding_type,
            $proposal->cooperation_value,
            $proposal->draft_contract
        );
    }
}
