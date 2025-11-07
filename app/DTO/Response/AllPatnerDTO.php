<?php

namespace App\DTO\Response;

class AllPatnerDTO
{
    public function __construct(
        public readonly string $app_id,
        public readonly string $code,
        public readonly string $name,
        public readonly string $category,
        public readonly ?string $address,
        public readonly string $activity_amount,
        // public readonly ?array $rating,
    ) {}

    /**
     * Convert a single model into a DTO.
     */

    public static function fromModel(object $partner): ?self
    {
        return new self(
            $partner->app_id,
            $partner->code,
            $partner->name,
            $partner->category,
            $partner->address,
            $partner->activity_amount,
            // $partner->rating,
        );
    }

    /**
     * Convert an array of models into DTOs.
     *
     * @param array $partners
     * @return self[]
     */
    public static function fromCollection(array $partners): ?array
    {
        return array_map(function ($partner) {
            $partner->activity_amount = $partner->activities->count();
            return self::fromModel($partner);
        }, $partners);
    }
}
