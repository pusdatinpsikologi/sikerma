<?php

namespace App\Repository;

use App\DTO\Request\SaveWorkItemDTO;
use App\DTO\Request\SubmitActivityEvaluationDTO;
use App\Models\Activity;
use App\Models\ActivityEvaluation;
use App\Models\ActivityWorkList;
use Illuminate\Http\Request;

class ActivityEvaluationRepository
{
    /**
     * Create a new class instance.
     */
    public function __construct() {}

    public function getAllActivityEvaluation(Request $request): array
    {
        return Activity::with(['users', 'cooperativeContract', 'evaluation', 'lists'])
            ->when($request, function ($query) use ($request) {
                if ($request->search !== '' && $request->tab === 'evaluasi') {
                    $query->whereHas('evaluation', function ($query) {
                        return $query->whereNull('final_result');
                    })->where(function ($query) use ($request) {
                        return $query->whereLike('name', '%' . $request->search . '%');
                    });
                    return;
                }

                if ($request->search !== '' && $request->tab === 'hasil') {
                    $query->whereHas('evaluation', function ($query) {
                        return $query->whereNotNull('final_result');
                    })->where(function ($query) use ($request) {
                        return $query->whereLike('name', '%' . $request->search . '%');
                    });
                    return;
                }

                if ($request->tab === 'hasil') {
                    $query->whereHas('evaluation', function ($query) {
                        return $query->whereNotNull('final_result');
                    });
                    return;
                }

                $query->whereHas('evaluation', function ($query) {
                    return $query->whereNull('final_result');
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

    public function getActivityEvaluationByID(string $app_id): Activity
    {
        return Activity::with(['users', 'cooperativeContract', 'evaluation', 'partner'])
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

    public function saveActivityEvaluation(SubmitActivityEvaluationDTO $dto): ActivityEvaluation
    {
        $activity_evaluation = ActivityEvaluation::whereCuid($dto->app_id)->first();
        $activity_evaluation->update([
            'evaluator' => $dto->evaluator,
            'reviews' => $dto->reviews,
            'notes' => $dto->notes,
            'suggestions' => $dto->suggestion,
            'final_result' => $dto->final_results,
            'updated_by' => auth()->guard('web')->user()->email,
        ]);
        return $activity_evaluation;
    }
}
