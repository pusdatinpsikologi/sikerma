<?php

namespace App\DTO\Request;

class SubmitActivityEvaluationDTO
{
    public function __construct(
        public readonly string $app_id,
        public readonly string $implementation_result,
        public readonly array $evaluator,
        public readonly array $reviews,
        public readonly string $notes,
        public readonly string $suggestion,
    ) {}

    public static function fromRequest(array $request): self
    {
        return new self(
            $request['app_id'],
            $request['implementation_result'],
            $request['evaluator'],
            $request['reviews'],
            $request['notes'],
            $request['suggestion'],
        );
    }
}
