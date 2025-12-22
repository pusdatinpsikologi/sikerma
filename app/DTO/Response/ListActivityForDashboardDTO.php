<?php

namespace App\DTO\Response;


class ListActivityForDashboardDTO
{
    public function __construct(
        public readonly string $app_id,
        public readonly string $name,
        public readonly string $start_date,
        public readonly string $end_date,
        public readonly string $partner_name,
        public readonly string $percentage,
    ) {}

    /**
     * Convert a single model into a DTO.
     */
    public static function fromModel(object $activity): ?self
    {
        return new self(
            $activity->app_id,
            $activity->name,
            $activity->start_date,
            $activity->end_date,
            $activity->partner_name,
            $activity->percentage,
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
            $work_list_total = $activity->lists?->count();
            $work_list_done = $activity->lists?->where('status', '=', 'Selesai')->count();

            if ($work_list_total === 0) {
                $percentage = 0;
            } else {
                $percentage = round(($work_list_done / $work_list_total) * 100, 0);
            }
            $activity->partner_name = $activity->partner->name;
            $activity->percentage = $percentage;
            return self::fromModel($activity);
        }, $activities);
    }
}
