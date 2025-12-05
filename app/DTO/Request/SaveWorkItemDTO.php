<?php

namespace App\DTO\Request;

class SaveWorkItemDTO
{
    public function __construct(
        public readonly string $app_id,
        public readonly string $name,
        public readonly string $status,
        public readonly string $updated_at,
        public readonly ?array $attachment,
    ) {}

    public static function fromRequest(array $request): self
    {
        return new self(
            $request['app_id'],
            $request['name'],
            $request['status'],
            $request['updated_at'],
            $request['attachment'],
        );
    }
}
