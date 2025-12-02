<?php

namespace App\DTO\Request;

class UploadDraftContractDTO
{
    public function __construct(
        public readonly array $file,
        public readonly string $version_name,
        public readonly string $notes,

    ) {}


    public static function fromRequest(array $request): self
    {
        return new self(
            $request['file'],
            $request['version_name'],
            $request['notes'],
        );
    }
}
