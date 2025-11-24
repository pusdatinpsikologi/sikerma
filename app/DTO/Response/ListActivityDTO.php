<?php

namespace App\DTO\Response;

class ListActivityDTO
{
    public function __construct(
        public readonly array $activities,
        public readonly array $payments,

    ) {}

    /**
     * Convert a single model into a DTO.
     */

    public static function fromModel(object $activity): ?self
    {
        return new self(
            $activity->activities,
            $activity->payments,
        );
    }

    /**
     * Convert an array of models into DTOs.
     *
     * @param array $activities
     * @return self[]
     */
    public static function fromCollection(array $activities): ?array
    {
        return array_map(function ($activity) {
            $paymentTerms = $activity->cooperativeContract->paymentTerms;
            $paymentNotPaid = $paymentTerms->where('status', 'Belum Lunas')->first();
            $executor = $activity->users()->wherePivot('status', 'executor from original initiator')->first();
            $activity->activities = [
                'app_id' => $activity->app_id,
                'code' => $activity->code,
                'name' => $activity->name,
                'start_date' => $activity->start_date,
                'end_date' => $activity->end_date,
                'partner_name' => $executor->partner->name,
                'pic_name' => $executor->name,
                'status' => $activity->status,
            ];
            $activity->payments = [
                'app_id' => $activity->app_id,
                'code' => $activity->code,
                'name' => $activity->name,
                'number_of_terms' => $paymentTerms->count(),
                'next_term' => $paymentNotPaid?->name,
                'due_date' => $paymentNotPaid?->due_date,
                'status' => $paymentNotPaid?->status,
            ];
            return self::fromModel($activity);
        }, $activities);
    }
}
