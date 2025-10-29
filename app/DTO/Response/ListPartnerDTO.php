<?php

namespace App\DTO\Response;


class ListPartnerDTO
{
    public function __construct(
        public readonly string $app_id,
        public readonly string $name,
        public readonly string $pic_name,
        public readonly string $pic_occupation,
        public readonly string $pic_email,
        public readonly string $pic_phone_number,
    ) {}

    /**
     * Convert a single model into a DTO.
     */
    public static function fromModel(object $partner): ?self
    {
        return new self(
            $partner->app_id,
            $partner->name,
            $partner->pic_name,
            $partner->pic_occupation,
            $partner->pic_email,
            $partner->pic_phone_number,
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
            $firstPIC = $partner->users[0];
            $partner->pic_name = $firstPIC->name;
            $partner->pic_occupation = $firstPIC->occupation;
            $partner->pic_email = $firstPIC->email;
            $partner->pic_phone_number = $firstPIC->phone_number;
            return self::fromModel($partner);
        }, $partners);
    }
}
