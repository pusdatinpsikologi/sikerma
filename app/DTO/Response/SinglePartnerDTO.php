<?php

namespace App\DTO\Response;

class SinglePartnerDTO
{
    public function __construct(
        public readonly string $app_id,
        public readonly string $code,
        public readonly string $name,
        public readonly string $category,
        public readonly ?string $address,
        // public readonly ?array $rating,
        public readonly array $pic,
        public readonly array $activity
    ) {}

    /**
     * Convert a single model into a DTO.
     */

    public static function fromModel(object $partner): ?self
    {
        $partner->pic = $partner->users->transform(function ($user) {
            return (object)[
                'app_id' => $user->app_id,
                'name' => $user->name,
                'email' => $user->email,
                'occupation' => $user->occupation,
                'phone_number' => $user->phone_number,
            ];
        })->all();

        $partner->activity = $partner->activities->transform(function ($activity) {
            $cooperativeContract = $activity->cooperativeContract;
            return (object)[
                'app_id' => $activity->app_id,
                'contract_type' => $cooperativeContract->contract_type,
                'reference_number' => $cooperativeContract->reference_number,
                'cooperation_name' => $cooperativeContract->cooperation_name,
                'final_result' => $activity->evaluation->final_result,
                'status' => $activity->status,
            ];
        })->all();

        return new self(
            $partner->app_id,
            $partner->code,
            $partner->name,
            $partner->category,
            $partner->address,
            // $partner->rating,]
            $partner->pic,
            $partner->activity,
        );
    }
}
