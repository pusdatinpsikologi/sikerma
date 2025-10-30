<?php

namespace App\DTO\Response;

class ListProposalSubmissionDTO
{
    public function __construct(
        public readonly string $app_id,
        public readonly string $code,
        public readonly string $created_at,
        public readonly string $cooperation_name,
        public readonly string $partner_name,
        public readonly string $cooperation_area,
        public readonly string $cooperation_activity,
        public readonly string $submission_response_deadline,
        public readonly string $latest_status,
    ) {}

    /**
     * Convert a single model into a DTO.
     */

    public static function fromModel(object $proposal): ?self
    {
        return new self(
            $proposal->app_id,
            $proposal->code,
            $proposal->created_at,
            $proposal->cooperation_name,
            $proposal->partner_name,
            $proposal->cooperation_area,
            $proposal->cooperation_activity,
            $proposal->submission_response_deadline,
            $proposal->latest_status,
        );
    }

    /**
     * Convert an array of models into DTOs.
     *
     * @param array $partners
     * @return self[]
     */
    public static function fromCollection(array $proposals): ?array
    {
        return array_map(function ($proposal) {
            $proposal->partner_name = $proposal->user->partner->name;
            return self::fromModel($proposal);
        }, $proposals);
    }
}
