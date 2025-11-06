<?php

namespace App\Services;

use App\DTO\Request\SaveActivityDTO;
use App\DTO\Request\UpdatePaymentTermDTO;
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

    public function saveActivity(SaveActivityDTO $dto): SingleActivityDTO
    {
        $activity = $this->activityRepository->saveActivity($dto);
        return SingleActivityDTO::fromModel($activity);
    }

    public function updatePaymentTerm(UpdatePaymentTermDTO $dto)
    {
        return $this->activityRepository->updatePaymentTerm($dto);
    }

    public function finishActivity(string $app_id)
    {
        return $this->activityRepository->finishActivity($app_id);
    }
}
