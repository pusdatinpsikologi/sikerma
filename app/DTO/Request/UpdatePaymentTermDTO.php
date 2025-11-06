<?php

namespace App\DTO\Request;

class UpdatePaymentTermDTO
{
    public function __construct(
        public readonly string $app_id,
        public readonly string $paid_amount,
        public readonly ?string $document,
    ) {}

    public static function fromRequest(array $request): self
    {
        return new self(
            $request['app_id'],
            $request['paid_amount'],
            $request['document'],
        );
    }
}
