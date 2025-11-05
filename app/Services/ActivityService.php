<?php

namespace App\Services;

use App\DTO\Response\ListActivityDTO;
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
}
