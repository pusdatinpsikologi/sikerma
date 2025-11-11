<?php

namespace App\DTO\Response;

class AllPICDTO
{
    public function __construct(
        public readonly string $pic_id,
        public readonly string $partner_id,
        public readonly string $pic_name,
        public readonly ?string $pic_occupation,
        public readonly ?string $email,
        public readonly ?string $pic_phone_number,
    ) {}

    /**
     * Convert a single model into a DTO.
     */

    public static function fromModel(object $pic): ?self
    {
        return new self(
            $pic->pic_id,
            $pic->partner_id,
            $pic->name,
            $pic->pic_occupation,
            $pic->email,
            $pic->pic_phone_number,
        );
    }

    /**
     * Convert an array of models into DTOs.
     *
     * @param array $partners
     * @return self[]
     */
    public static function fromCollection(?array $pic): ?array
    {
        if (!$pic) {
            return null;
        }
        return array_map(function ($pic) {
            $pic->pic_id = $pic->app_id;
            $pic->partner_id = $pic->partner->app_id;
            $pic->pic_name = $pic->name;
            $pic->pic_occupation = $pic->occupation;
            $pic->pic_phone_number = $pic->phone_number;
            return self::fromModel($pic);
        }, $pic);
    }
}
