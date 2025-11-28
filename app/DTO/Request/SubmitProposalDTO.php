<?php

namespace App\DTO\Request;

class SubmitProposalDTO
{
    public function __construct(
        public readonly ?string $app_id,
        public readonly string $cooperation_area,
        public readonly string $cooperation_activity,
        public readonly string $submission_response_deadline,
        public readonly string $cooperation_name,
        public readonly string $cooperation_scope,
        public readonly string $cooperation_period_in_numeric,
        public readonly string $cooperation_period_in_text,
        public readonly string $funding_type,
        public readonly ?string $cooperation_value,
        public readonly array $documents,
        public readonly ?array $draft_contract,
        public readonly ?string $contract_type,
        public readonly ?array $attachments,
        public readonly ?array $partners,
    ) {}

    public static function fromRequest(array $request): self
    {
        return new self(
            $request['app_id'] ?? null,
            $request['cooperation_area'],
            $request['cooperation_activity'],
            $request['submission_response_deadline'],
            $request['cooperation_name'],
            $request['cooperation_scope'],
            $request['cooperation_period_in_numeric'],
            $request['cooperation_period_in_text'],
            $request['funding_type'],
            $request['cooperation_value'] ?? null,
            $request['documents'] ?? '',
            $request['draft_contract'] ?? null,
            $request['contract_type'] ?? null,
            $request['attachments'] ?? null,
            $request['partners'] ?? null,
        );
    }
}
