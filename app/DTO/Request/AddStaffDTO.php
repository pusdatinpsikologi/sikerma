<?php

namespace App\DTO\Request;

class AddStaffDTO
{
    public function __construct(
        public readonly string $name,
        public readonly string $email,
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
            $request['name'],
            $request['email'],
            $request['phone_number'],
            $request['occupation'],
            $request['gender'],
            $request['birthdate'] ?? null,
            $request['role'],
        );
    }
}
