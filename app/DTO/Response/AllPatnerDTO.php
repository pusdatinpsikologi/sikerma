<?php

namespace App\DTO\Response;

use Illuminate\Pagination\LengthAwarePaginator;

class AllPatnerDTO
{
    public function __construct(
        public readonly string $app_id,
        public readonly string $code,
        public readonly string $name,
        public readonly string $category,
        public readonly ?string $address,
        public readonly string $activity_amount,
        public readonly ?string $rating,
        public readonly ?string $logo,
        public readonly ?bool $is_verified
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
            $partner->rating,
            $partner->logo,
            $partner->is_verified
        );
    }

    /**
     * Convert an array of models into DTOs.
     *
     * @param LengthAwarePaginator $partners
     * @return self[]
     */
    public static function fromCollection(LengthAwarePaginator $partners): ?array
    {
        return [
            'item_per_page' => $partners->perPage(),
            'current_page' => $partners->currentPage(),
            'last_page' => $partners->lastPage(),
            'total' => $partners->total(),
            'data' => array_map(function ($partner) {
                $partner->activity_amount = $partner->activities->count();
                return self::fromModel($partner);
            }, $partners->items()),
        ];
    }
}
