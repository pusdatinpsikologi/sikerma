<?php

namespace App\DTO\Request;

class AddPartnerDTO
{
    public function __construct(
        public readonly string $category,
        public readonly string $name,
        public readonly string $address,
        public readonly string $pic_name,
        public readonly string $pic_occupation,
        public readonly string $pic_email,
        public readonly string $pic_phone_number,
    ) {}

    public static function fromRequest(array $request): self
    {
        return new self(
            $request['category'],
            $request['name'],
            $request['address'],
            $request['pic_name'],
            $request['pic_occupation'],
            $request['pic_email'],
            $request['pic_phone_number'],
        );
    }
}
