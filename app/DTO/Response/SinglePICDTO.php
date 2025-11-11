<?php

namespace App\DTO\Response;

use App\Models\User;

class SinglePICDTO
{
    public function __construct(
        public readonly string $app_id,
        public readonly string $name,
        public readonly string $email,
        public readonly string $phone_number,
        public readonly string $occupation,
        public readonly string $partner_id,
    ) {}

    public static function fromModel(User $model): self
    {
        return new self(
            $model->app_id,
            $model->name,
            $model->email,
            $model->phone_number,
            $model->occupation,
            $model->partner_id,
        );
    }
}
