<?php

namespace App\Repository;

use App\DTO\Request\SaveWorkItemDTO;
use App\DTO\Request\SubmitActivityEvaluationDTO;
use App\Models\Activity;
use App\Models\ActivityEvaluation;
use App\Models\ActivityWorkList;
use App\Models\Partner;
use App\Services\UtilService;
use Illuminate\Http\Request;

class ActivityEvaluationRepository
{
    /**
     * Create a new class instance.
     */
    public function __construct(
        private readonly UtilService $util
    ) {}

    public function getAllActivityEvaluation(Request $request): array
    {
        return Activity::with(['users', 'cooperativeContract', 'evaluation', 'lists'])
            ->when($request, function ($query) use ($request) {
                if ($request->tab === 'evaluasi') {
                    if ($request->search) {
                        $query->whereHas('evaluation', function ($query) {
                            $query->whereNull('final_result');
                        })->where(function ($query) use ($request) {
                            $query->whereLike('name', '%' . $request->search . '%');
                        });
                    }
                    $query->whereHas('evaluation', function ($query) {
                        $query->whereNull('final_result');
                    });
                }

                if ($request->tab === 'hasil') {
                    if ($request->search) {
                        $query->whereHas('evaluation', function ($query) {
                            $query->whereNotNull('final_result');
                        })->where(function ($query) use ($request) {
                            $query->whereLike('name', '%' . $request->search . '%');
                        });
                    }
                    $query->whereHas('evaluation', function ($query) {
                        $query->whereNotNull('final_result');
                    });
                }

                if ($request->filter) {
                    $query->whereHas('cooperativeContract', function ($query) use ($request) {
                        $query->where('cooperation_area', 'ILIKE', '%' . $request->filter . '%');
                    });
                }
            })
            ->whereHas('evaluation', function ($query) use ($request) {
                if ($request->tab === 'hasil') {
                    return $query->whereNotNull('final_result');
                }
                $query->whereNull('final_result');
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
        $partner_id = $activity_evaluation->activity->partner_id;
        $activity_evaluation->update([
            'evaluator' => $dto->evaluator,
            'reviews' => $dto->reviews,
            'notes' => $dto->notes,
            'suggestions' => $dto->suggestion,
            'final_result' => $dto->final_results,
            'updated_by' => auth()->guard('web')->user()->email,
        ]);

        $allPartnerActivity = Activity::where('partner_id', $partner_id)
            ->whereHas('evaluation', function ($query) {
                $query->whereNotNull('final_result');
            })->count();

        $sumAllFinalResultActivity = ActivityEvaluation::whereNotNull('final_result')
            ->whereHas('activity', function ($query) use ($partner_id) {
                $query->where('partner_id', $partner_id);
            })->sum('final_result');

        $partnerRating = $sumAllFinalResultActivity / $allPartnerActivity;

        $partner = Partner::where('id', $partner_id)->first();
        $partner->update([
            'rating' => $partnerRating,
            'rating_description' => $this->util->getRatingText($partnerRating),
            'updated_by' => auth()->guard('web')->user()->email
        ]);

        return $activity_evaluation;
    }
}
