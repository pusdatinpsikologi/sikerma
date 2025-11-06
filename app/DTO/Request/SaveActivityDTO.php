<?php

namespace App\DTO\Request;

class SaveActivityDTO
{
    public function __construct(
        public readonly string $app_id,
        public readonly array $documents,
        public readonly array $work_lists,
    ) {}

    public static function fromRequest(array $request): self
    {
        return new self(
            $request['app_id'],
            $request['documents'],
            $request['work_lists'],
        );
    }
}
