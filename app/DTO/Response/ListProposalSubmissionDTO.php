<?php

namespace App\DTO\Response;

use Illuminate\Database\Eloquent\Collection;

class ListProposalSubmissionDTO
{
    public function __construct(
        public readonly string $app_id,
        public readonly string $code,
        public readonly string $created_at,
        public readonly string $cooperation_name,
        public ?array $partners,
        public readonly string $cooperation_area,
        public readonly string $cooperation_activity,
        public readonly string $submission_response_deadline,
        public readonly string $latest_status,
        public readonly ?Collection $personInCharges,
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
            $proposal->partners,
            $proposal->cooperation_area,
            $proposal->cooperation_activity,
            $proposal->submission_response_deadline,
            $proposal->latest_status,
            $proposal->personInCharges,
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
            $partners = $proposal->personInCharges->transform(function ($pic) {
                return (object)[
                    'app_id' => $pic->app_id,
                    'name' => $pic->name,
                    'email' => $pic->email,
                    'occupation' => $pic->occupation,
                    'phone_number' => $pic->phone_number,
                ];
            });

            $proposal->partners = $partners->all();
            return self::fromModel($proposal);
        }, $proposals);
    }
}
