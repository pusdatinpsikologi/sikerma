<?php

namespace App\Services;

use App\DTO\Response\ListActivityDTO;
use App\DTO\Response\SingleActivityDTO;
use App\Repository\ActivityRepository;

class ActivityService
{
    /**
     * Create a new class instance.
     */
    public function __construct(private readonly ActivityRepository $activityRepository) {}

    public function getAllActivities(): array
    {
        $activities = $this->activityRepository->getAllActivities();
        return ListActivityDTO::fromCollection($activities);
    }

    public function getActivityByID(string $app_id): SingleActivityDTO
    {
        $activity = $this->activityRepository->getActivityByID($app_id);
        return SingleActivityDTO::fromModel($activity);
    }
}
