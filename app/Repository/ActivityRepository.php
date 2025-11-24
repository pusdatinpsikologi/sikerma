<?php

namespace App\Repository;

use App\DTO\Request\SaveActivityDTO;
use App\DTO\Request\UpdatePaymentTermDTO;
use App\Models\Activity;
use App\Models\ActivityDocumentation;
use App\Models\ActivityEvaluation;
use App\Models\ActivityWorkList;
use App\Models\ContractPaymentTerm;
use App\Services\UtilService;

class ActivityRepository
{
    /**
     * Create a new class instance.
     */
    public function __construct(private readonly UtilService $utils) {}

    public function getAllActivities(): array
    {
        $loggedInUser = auth()->guard('web')->user();
        return Activity::with(['users', 'cooperativeContract'])
            ->when($loggedInUser->roles()->first()?->name != 'approver', function ($query) use ($loggedInUser) {
                $query->whereHas('users', function ($query) use ($loggedInUser) {
                    $query->where('activity_accounts.user_id', $loggedInUser->id);
                });
            })
            ->select([
                'id',
                'app_id',
                'cooperative_contract_id',
                'code',
                'name',
                'start_date',
                'end_date',
                'status'
            ])->get()
            ->all();
    }

    public function getActivityByID(string $app_id): Activity
    {
        return Activity::with(['cooperativeContract', 'users', 'lists', 'documentations'])
            ->where('app_id', $app_id)
            ->select(
                'id',
                'app_id',
                'partner_id',
                'cooperative_contract_id',
                'code',
                'name',
                'start_date',
                'end_date',
                'status'
            )
            ->first();
    }


    public function saveActivity(SaveActivityDTO $dto): Activity
    {
        // TODO: update after UI is ready
        $loggedInUser = auth()->guard('web')->user();
        $activity = Activity::where('app_id', $dto->app_id)->first();

        // store the documents
        foreach ($dto->documents as $document) {
            $newDocument = ActivityDocumentation::create([
                'file_name' => $document['file_name'],
                'mime_type' => $document['mime_type'],
                'size' => $document['size'],
                'url' => $document['url'],
                'created_by' => $loggedInUser->email,
            ]);
            $newDocument->activity()->associate($activity->id);
            $newDocument->save();
        }

        // store the work lists

        if (!empty($dto->work_lists)) {
            foreach ($dto->work_lists as $workList) {
                $newWorkList = ActivityWorkList::create([
                    'name' => $workList['name'],
                    'status' => $workList['status'],
                    'created_by' => $loggedInUser->email,
                ]);
                $newWorkList->activity()->associate($activity->id);
                $newWorkList->save();
            }
        }

        return $activity;
    }

    public function updatePaymentTerm(UpdatePaymentTermDTO $dto): ContractPaymentTerm
    {
        $paymentTerm = ContractPaymentTerm::whereCuid($dto->app_id)->first();
        $paymentTerm->update([
            'paid_amount' => $dto->nominal,
            'proof_of_payment' => $dto->proof_of_payment,
            'status' => 'paid',
            'updated_by' => auth()->guard('web')->user()->email,
        ]);
        return $paymentTerm;
    }

    public function finishActivity(string $app_id): Activity
    {
        $loggedInUser = auth()->guard('web')->user();

        // update activity status first,
        $activity = Activity::whereCuid($app_id)->first();
        $activity->update([
            'status' => 'Selesai',
            'updated_by' => $loggedInUser->email,
        ]);

        // then, create activity evaluation
        $evaluation = ActivityEvaluation::create([
            'created_by' => $loggedInUser->email,
        ]);
        $evaluation->activity()->associate($activity->id);
        $evaluation->save();
        return $activity;
    }
}
