<?php

namespace App\DTO\Request;

class UpdateUserDTO
{
    public function __construct(
        public readonly string $app_id,
        public readonly string $name,
        public readonly string $email,
        public readonly string $phone_number,
        public readonly string $occupation,
        public readonly string $gender,
        public readonly string $birthdate,
    ) {}

    /**
     * Convert a single model into a DTO.
     */

    public static function fromRequest(array $request): ?self
    {
        return new self(
            $request['app_id'],
            $request['name'],
            $request['email'],
            $request['phone_number'],
            $request['occupation'],
            $request['gender'],
            $request['birthdate'],
        );
    }
}
