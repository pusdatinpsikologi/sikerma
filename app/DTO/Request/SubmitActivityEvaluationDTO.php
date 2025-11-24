<?php

namespace App\DTO\Request;

class SubmitActivityEvaluationDTO
{
    public function __construct(
        public readonly string $app_id,
        public readonly array $evaluator,
        public readonly array $reviews,
        public readonly string $notes,
        public readonly string $suggestion,
        public float $final_results
    ) {}

    public static function fromRequest(array $request): self
    {
        return new self(
            $request['app_id'],
            $request['evaluator'],
            $request['reviews'],
            $request['notes'],
            $request['suggestion'],
            $request['final_results']
        );
    }
}
