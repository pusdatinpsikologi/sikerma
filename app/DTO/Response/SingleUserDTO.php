<?php

namespace App\DTO\Response;

class SingleUserDTO
{
    public function __construct(
        public readonly string $app_id,
        public readonly string $code,
        public readonly ?string $nip,
        public readonly ?string $nim,
        public readonly string $name,
        public readonly string $email,
        public readonly string $phone_number,
        public readonly string $occupation,
        public readonly ?string $role,
        public readonly ?string $gender,
        public readonly ?string $birthdate,
    ) {}

    /**
     * Convert a single model into a DTO.
     */

    public static function fromModel(object $user): ?self
    {
        $user->role = $user->roles->first()?->name;
        return new self(
            $user->app_id,
            $user->code,
            $user->nip ?? '',
            $user->nim ?? '',
            $user->name ?? '',
            $user->email ?? '',
            $user->phone_number ?? '',
            $user->occupation ?? '',
            $user->role ?? '',
            $user->gender ?? '',
            $user->birthdate ?? '',
        );
    }
}
