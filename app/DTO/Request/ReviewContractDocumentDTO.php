<?php

namespace App\DTO\Request;

class ReviewContractDocumentDTO
{
    public function __construct(
        public readonly string $cooperative_contract_id,
        public readonly string $document_id,
        public readonly ?string $notes,
    ) {}

    public static function fromRequest(array $request): self
    {
        return new self(
            $request['cooperative_contract_id'],
            $request['document_id'],
            $request['notes'],
        );
    }
}
