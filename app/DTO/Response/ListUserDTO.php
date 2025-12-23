<?php

namespace App\DTO\Response;

use Illuminate\Pagination\LengthAwarePaginator;

class ListUserDTO
{
    public function __construct(
        public readonly string $app_id,
        public readonly string $code,
        public readonly string $name,
        public readonly string $email,
        public readonly string $phone_number,
        public readonly string $occupation,
        public readonly ?string $role,
    ) {}

    /**
     * Convert a single model into a DTO.
     */

    public static function fromModel(object $user): ?self
    {
        return new self(
            $user->app_id,
            $user->code,
            $user->name ?? '',
            $user->email ?? '',
            $user->phone_number ?? '',
            $user->occupation ?? '',
            $user->role ?? '',
        );
    }
    /**
     * Convert an array of models into DTOs.
     *
     * @param LengthAwarePaginator $users
     * @return self[]
     */
    public static function fromCollection(LengthAwarePaginator $users): ?array
    {
        return [
            'item_per_page' => $users->perPage(),
            'current_page' => $users->currentPage(),
            'last_page' => $users->lastPage(),
            'total' => $users->total(),
            'data' => array_map(function ($user) {
                $user->role = $user->roles->first()?->name;
                return self::fromModel($user);
            }, $users->items()),
        ];
    }
}
