<?php

namespace App\Repository;

use App\Models\Activity;
use App\Models\ActivityEvaluation;

class ActivityEvaluationRepository
{
    /**
     * Create a new class instance.
     */
    public function __construct() {}

    public function getAllActivityEvaluation(): array
    {
        $loggedInUser = auth()->guard('web')->user();
        return Activity::with(['users', 'cooperativeContract', 'evaluation'])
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
}
