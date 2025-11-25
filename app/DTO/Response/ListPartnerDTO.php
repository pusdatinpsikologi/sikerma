<?php

namespace App\DTO\Response;


class ListPartnerDTO
{
    public function __construct(
        public readonly ?string $partner_id,
        public readonly ?string $name,
        public readonly ?string $pic_id,
        public readonly ?string $pic_name,
        public readonly ?string $pic_occupation,
        public readonly ?string $email,
        public readonly ?string $pic_phone_number,
    ) {}

    /**
     * Convert a single model into a DTO.
     */
    public static function fromModel(object $partner): ?self
    {
        return new self(
            $partner->partner_id,
            $partner->name,
            $partner->pic_id,
            $partner->pic_name,
            $partner->pic_occupation,
            $partner->email,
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
            $partner->partner_id = $partner->app_id;
            $partner->pic_id = $firstPIC->app_id;
            $partner->pic_name = $firstPIC->name;
            $partner->pic_occupation = $firstPIC->occupation;
            $partner->email = $firstPIC->email;
            $partner->pic_phone_number = $firstPIC->phone_number;
            return self::fromModel($partner);
        }, $partners);
    }
}
