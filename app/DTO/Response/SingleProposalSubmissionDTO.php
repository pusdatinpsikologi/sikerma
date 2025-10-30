<?php

namespace App\DTO\Response;

class SingleProposalSubmissionDTO
{

    public function __construct(
        public readonly string $code,
        public readonly string $cooperation_area,
        public readonly string $cooperation_activity,
        public readonly string $submission_response_deadline,
        public readonly string $cooperation_name,
        public readonly string $cooperation_scope,
        public readonly string $cooperation_period_in_numeric,
        public readonly string $cooperation_period_in_text,
        public readonly string $funding_type,
        public readonly ?string $cooperation_value,
        public readonly string $documents,
        public readonly ?string $draft_contract,
        public readonly ?string $contract_type,
        public readonly ?string $attachments,
        public readonly ?string $latest_status,
        public readonly string $created_by,
    ) {}

    /**
     * Convert a single model into a DTO.
     */
    public static function fromModel(object $proposal): ?self
    {
        return new self(
            $proposal->code,
            $proposal->cooperation_area,
            $proposal->cooperation_activity,
            $proposal->submission_response_deadline,
            $proposal->cooperation_name,
            $proposal->cooperation_scope,
            $proposal->cooperation_period_in_numeric,
            $proposal->cooperation_period_in_text,
            $proposal->funding_type,
            $proposal->cooperation_value,
            $proposal->documents,
            $proposal->draft_contract,
            $proposal->contract_type,
            $proposal->attachments,
            $proposal->latest_status,
            $proposal->created_by,
        );
    }
}
