<?php

namespace App\DTO\Response;


class FinalizedContractDTO
{
    public function __construct(
        public readonly string $cooperative_contract_id,
        public readonly string $code,
        public readonly string $latest_draft_contract,
        public readonly string $latest_status,
    ) {}

    /**
     * Convert a single model into a DTO.
     */
    public static function fromModel(object $cooperativeContract): ?self
    {
        return new self(
            $cooperativeContract->id,
            $cooperativeContract->code,
            $cooperativeContract->latest_draft_contract,
            $cooperativeContract->latest_status,
        );
    }
}
