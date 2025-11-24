<?php

namespace App\DTO\Request;

class UpdatePaymentTermDTO
{
    public function __construct(
        public readonly string $app_id,
        public readonly string $nominal,
        public readonly ?string $proof_of_payment,
    ) {}

    public static function fromRequest(array $request): self
    {
        return new self(
            $request['app_id'],
            $request['nominal'],
            $request['proof_of_payment'],
        );
    }
}
