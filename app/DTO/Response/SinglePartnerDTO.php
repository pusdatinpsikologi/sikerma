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
        public readonly array $pic,
        public readonly array $activity,
        public readonly int $total_activity,
        public readonly int $ongoing_activity,
        public readonly int $completed_activity,
        public readonly ?string $rating,
        public readonly ?string $logo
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
            $activity->loadMissing('cooperativeContract');
            $cooperativeContract = $activity->cooperativeContract;
            return (object)[
                'app_id' => $activity->app_id,
                'code' => $activity->code,
                'contract_type' => $cooperativeContract->contract_type,
                'reference_number' => $cooperativeContract->reference_number,
                'cooperation_name' => $cooperativeContract->cooperation_name,
                'final_result' => (float) $activity?->evaluation?->final_result,
                'status' => $activity->status,
                'start_date' => $activity->start_date,
                'end_date' => $activity->end_date,
                'work_list_done' => $activity->lists->where('status', 'Selesai')->count(),
                'work_list_pending' => $activity->lists->where('status', 'Belum Selesai')->count(),
                'work_list_total' => $activity->lists->count(),
            ];
        })->all();

        return new self(
            $partner->app_id,
            $partner->code,
            $partner->name,
            $partner->category,
            $partner->address,
            $partner->pic,
            $partner->activity,
            $partner->activities->count(),
            $partner->activities->where('status', 'Berlangsung')->count(),
            $partner->activities->where('status', 'Selesai')->count(),
            $partner->rating,
            $partner->logo
        );
    }
}
