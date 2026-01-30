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
        public readonly ?string $partner,
    ) {}

    /**
     * Convert a single model into a DTO.
     */

    public static function fromModel(object $user): ?self
    {
        $role = $user->roles ? $user->roles->first()?->name : '';
        $roleMapped = $role === 'inisiator_eksekutor' ? 'Eksekutor + Inisiator' : ucfirst($role);

        $user->partner = $user->partner?->name;
        return new self(
            $user->app_id,
            $user->code,
            $user->nip ?? '',
            $user->nim ?? '',
            $user->name ?? '',
            $user->email ?? '',
            $user->phone_number ?? '',
            $user->occupation ?? '',
            $roleMapped,
            $user->gender ?? '',
            $user->birthdate,
            $user->partner
        );
    }
}
