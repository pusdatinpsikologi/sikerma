<?php

namespace App\DTO\Request;

class UpdateUserDTO
{
    public function __construct(
        public readonly string $app_id,
        public readonly string $name,
        public readonly string $phone_number,
        public readonly string $occupation,
        public readonly ?string $gender,
        public readonly ?string $birthdate,
        public readonly ?string $role,
    ) {}

    /**
     * Convert a single model into a DTO.
     */

    public static function fromRequest(array $request): ?self
    {
        return new self(
            $request['app_id'],
            $request['name'],
            $request['phone_number'],
            $request['occupation'],
            $request['gender'],
            $request['birthdate'] ?? null,
            $request['role'],
        );
    }
}
