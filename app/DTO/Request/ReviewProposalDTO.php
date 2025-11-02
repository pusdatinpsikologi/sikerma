<?php

namespace App\DTO\Request;

class ReviewProposalDTO
{
    public function __construct(
        public readonly string $proposal_submission_id,
        public readonly string $status,
        public readonly ?string $notes,
    ) {}

    public static function fromRequest(array $request): self
    {
        return new self(
            $request['proposal_submission_id'],
            $request['status'],
            $request['notes']
        );
    }
}
