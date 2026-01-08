<?php

namespace App\DTO\Response;

class ListCooperativeContractDTO
{
    public function __construct(
        public readonly string $app_id,
        public readonly string $code,
        public readonly ?string $reference_number,
        public readonly string $cooperation_name,
        public readonly string $partner_name,
        public readonly string $cooperation_area,
        public readonly ?string $cooperation_value,
        public readonly string $finalization_deadline,
        public readonly ?string $updated_by,
        public readonly string $latest_status,
        public readonly string $updated_at
    ) {}

    /**
     * Convert a single model into a DTO.
     */

    public static function fromModel(object $cooperativeContract): ?self
    {
        return new self(
            $cooperativeContract->app_id,
            $cooperativeContract->code,
            $cooperativeContract->reference_number,
            $cooperativeContract->cooperation_name,
            $cooperativeContract->partner_name,
            $cooperativeContract->cooperation_area,
            $cooperativeContract->cooperation_value,
            $cooperativeContract->finalization_deadline,
            $cooperativeContract->updated_by,
            $cooperativeContract->latest_status,
            $cooperativeContract->updated_at
        );
    }

    /**
     * Convert an array of models into DTOs.
     *
     * @param array $cooperativeContracts
     * @return self[]
     */
    public static function fromCollection(array $cooperativeContracts): ?array
    {
        return array_map(function ($cooperativeContract) {
            $cooperativeContract->partner_name = $cooperativeContract->users()->wherePivot('status', 'executor from original initiator')->first()->partner->name;
            return self::fromModel($cooperativeContract);
        }, $cooperativeContracts);
    }
}
