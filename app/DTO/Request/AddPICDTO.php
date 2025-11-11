<?php

namespace App\DTO\Request;

class AddPICDTO
{
    public function __construct(
        public readonly string $partner_id,
        public readonly string $name,
        public readonly string $email,
        public readonly string $occupation,
        public readonly string $phone_number,
    ) {}

    public static function fromRequest(array $request): self
    {
        return new self(
            $request['partner_id'],
            $request['name'],
            $request['email'],
            $request['occupation'],
            $request['phone_number'],
        );
    }
}
