<?php

namespace App\Services;

use App\DTO\Request\SaveActivityDraftDTO;
use App\DTO\Request\SaveActivityDTO;
use App\DTO\Request\SaveWorkItemDTO;
use App\DTO\Request\UpdatePaymentTermDTO;
use App\DTO\Response\ListActivityDTO;
use App\DTO\Response\ListActivityForDashboardDTO;
use App\DTO\Response\SingleActivityDTO;
use App\Repository\ActivityRepository;
use Illuminate\Http\Request;

class ActivityService
{
    /**
     * Create a new class instance.
     */
    public function __construct(private readonly ActivityRepository $activityRepository) {}

    public function getAllActivities(Request $request): array
    {
        $activities = $this->activityRepository->getAllActivities($request);
        return ListActivityDTO::fromCollection($activities);
    }

    public function getAllActivitiesForDashboard(): array
    {
        $activities = $this->activityRepository->getAllActivitiesForDashboard();
        return ListActivityForDashboardDTO::fromCollection($activities);
    }

    public function getActivityByID(string $app_id): SingleActivityDTO
    {
        $activity = $this->activityRepository->getActivityByID($app_id);
        return SingleActivityDTO::fromModel($activity);
    }

    public function saveActivityAsDraft(SaveActivityDraftDTO $dto)
    {
        return $this->activityRepository->saveActivityAsDraft($dto);
    }

    public function removeActivityDocument(string $document_id)
    {
        return $this->activityRepository->removeActivityDocument($document_id);
    }

    public function finishActivity(SaveActivityDTO $dto)
    {
        return $this->activityRepository->finishActivity($dto);
    }

    public function updatePaymentTerm(UpdatePaymentTermDTO $dto)
    {
        return $this->activityRepository->updatePaymentTerm($dto);
    }

    public function saveWorkItem(SaveWorkItemDTO $dto, string $activity_id)
    {
        return $this->activityRepository->saveWorkItem($dto, $activity_id);
    }

    public function deleteWorkItem(string $id)
    {
        return $this->activityRepository->deleteWorkItem($id);
    }

    public function changeWorkItemStatus(string $id, string $status)
    {
        return $this->activityRepository->changeWorkItemStatus($id, $status);
    }

    public function insertWorkItemAttachment(string $id, array $attachment)
    {
        return $this->activityRepository->insertWorkItemAttachment($id, $attachment);
    }
}
