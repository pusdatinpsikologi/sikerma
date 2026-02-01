<?php

namespace App\DTO\Request;

class SaveActivityDraftDTO
{
    public function __construct(
        public readonly string $app_id,
        public readonly ?string $implementation_results,
        public readonly ?array $documents,
    ) {}

    public static function fromRequest(array $request): self
    {
        return new self(
            $request['app_id'],
            $request['implementation_results'],
            $request['documents'],
        );
    }
}
