<?php

namespace App\Repository;

use App\DTO\Request\SaveActivityDTO;
use App\DTO\Request\SaveWorkItemDTO;
use App\DTO\Request\UpdatePaymentTermDTO;
use App\Models\Activity;
use App\Models\ActivityDocumentation;
use App\Models\ActivityEvaluation;
use App\Models\ActivityWorkAttachment;
use App\Models\ActivityWorkList;
use App\Models\ContractPaymentTerm;
use App\Models\Notification;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Http\Request;

class ActivityRepository
{
    /**
     * Create a new class instance.
     */
    public function __construct() {}

    public function getAllActivities(Request $request): array
    {
        $loggedInUser = auth()->guard('web')->user();
        $role = $loggedInUser->roles->first()?->name;

        return Activity::with(['users', 'cooperativeContract', 'cooperativeContract.paymentTerms'])
            ->when($role, function ($query) use ($role) {
                if ($role !== 'approver' && $role !== 'admin') {
                    $query->whereHas('users', function ($query) {
                        $query->where('users.id', auth()->guard('web')->user()->id);
                    });
                }
            })
            ->when($request, function ($query) use ($request) {
                if ($request->tab === 'kegiatan') {
                    if ($request->search) {
                        $query->where('name', 'ILIKE', '%' . $request->search . '%');
                    }
                    if ($request->filter && $request->filter !== 'Semua Status') {
                        $query->where('status', $request->filter);
                    }
                }

                if ($request->tab === 'pembayaran') {
                    if ($request->search) {
                        $query->where('name', 'ILIKE', '%' . $request->search . '%');
                    }
                    if ($request->filter && $request->filter !== 'Semua Status') {
                        $query->whereHas('cooperativeContract.paymentTerms', function ($q) use ($request) {
                            $q->where('status', $request->filter);
                        });
                    }
                }
            })
            ->orderBy('id', 'desc')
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

    public function getAllActivitiesForDashboard(): array
    {
        $loggedInUser = auth()->guard('web')->user();
        $role = $loggedInUser->roles->first()?->name;
        return Activity::with(['users', 'cooperativeContract', 'cooperativeContract.paymentTerms', 'partner', 'lists'])
            ->when($role, function ($query) use ($role) {
                if ($role !== 'approver') {
                    $query->whereHas('users', function ($query) {
                        $query->where('users.id', auth()->guard('web')->user()->id);
                    });
                }
            })
            ->orderBy('created_at', 'desc')
            ->select([
                'id',
                'app_id',
                'partner_id',
                'cooperative_contract_id',
                'name',
                'start_date',
                'end_date',
            ])
            ->limit(3)
            ->get()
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


    public function finishActivity(SaveActivityDTO $dto): Activity
    {
        $loggedInUser = auth()->guard('web')->user();
        $activity = Activity::where('app_id', $dto->app_id)->first();

        // store the documents
        foreach ($dto->documents as $document) {
            $newDocument = ActivityDocumentation::create([
                'name' => $document['name'],
                'mime_type' => $document['mime_type'],
                'size' => $document['size'],
                'url' => $document['url'],
                'created_by' => $loggedInUser->email,
            ]);
            $newDocument->activity()->associate($activity->id);
            $newDocument->save();
        }
        // update work list to be done, if there is any unresolved work item.
        $unresolvedWorkItems = array_filter($dto->work_lists, function ($workList) {
            return $workList['status'] === 'Belum Selesai';
        });

        if (!empty($unresolvedWorkItems)) {
            foreach ($dto->work_lists as $workList) {
                $workItem = ActivityWorkList::where('app_id', $workList['app_id'])->first();
                if ($workItem->status === 'Belum Selesai') {
                    $workItem->update(['status' => 'Selesai']);
                }
            }
        }
        // update activity status first,
        $activity->update([
            'status' => 'Selesai',
            'updated_by' => $loggedInUser->email,
        ]);

        // create notification
        $notification = Notification::create([
            'type' => 'Kegiatan Selesai',
            'title' => '<b>Kegiatan Selesai</b>',
            'body' => "<b>$loggedInUser->name</b> telah menyelesaikan Kegiatan <b>$activity->name</b> dengan ID Kegiatan <b>$activity->code</b>",
            'created_by' => $loggedInUser->email,
        ]);
        $approver = User::where('email', $activity->cooperativeContract->approvals->last()->approver_email)->first();
        $notification->users()->attach([$loggedInUser->id, $approver->id], ['created_by' => $loggedInUser->email]); // send notif to executor and staff
        $notification->save();

        // then, create activity evaluation
        $evaluation = ActivityEvaluation::create([
            'implementation_results' => $dto->implementation_results,
            'created_by' => $loggedInUser->email,
        ]);
        $evaluation->activity()->associate($activity->id);
        $evaluation->save();

        return $activity;
    }

    public function saveActivityAsDraft(SaveActivityDTO $dto): Activity
    {
        $loggedInUser = auth()->guard('web')->user();
        $activity = Activity::where('app_id', $dto->app_id)->first();

        // store the documents
        foreach ($dto->documents as $document) {
            $newDocument = ActivityDocumentation::create([
                'name' => $document['name'],
                'mime_type' => $document['mime_type'],
                'size' => $document['size'],
                'url' => $document['url'],
                'created_by' => $loggedInUser->email,
            ]);
            $newDocument->activity()->associate($activity->id);
            $newDocument->save();
        }
        // update work list to be done, if there is any unresolved work item.
        $unresolvedWorkItems = array_filter($dto->work_lists, function ($workList) {
            return $workList['status'] === 'Belum Selesai';
        });

        if (!empty($unresolvedWorkItems)) {
            foreach ($dto->work_lists as $workList) {
                $workItem = ActivityWorkList::where('app_id', $workList['app_id'])->first();
                if ($workItem->status === 'Belum Selesai') {
                    $workItem->update(['status' => 'Selesai']);
                }
            }
        }
        // update activity status first,
        $activity->update([
            'status' => 'Selesai',
            'updated_by' => $loggedInUser->email,
        ]);

        // create notification
        $notification = Notification::create([
            'type' => 'Kegiatan Selesai',
            'title' => '<b>Kegiatan Selesai</b>',
            'body' => "<b>$loggedInUser->name</b> telah menyelesaikan Kegiatan <b>$activity->name</b> dengan ID Kegiatan <b>$activity->code</b>",
            'created_by' => $loggedInUser->email,
        ]);
        $approver = User::where('email', $activity->cooperativeContract->approvals->last()->approver_email)->first();
        $notification->users()->attach([$loggedInUser->id, $approver->id], ['created_by' => $loggedInUser->email]); // send notif to executor and staff
        $notification->save();

        // then, create activity evaluation
        $evaluation = ActivityEvaluation::create([
            'implementation_results' => $dto->implementation_results,
            'created_by' => $loggedInUser->email,
        ]);
        $evaluation->activity()->associate($activity->id);
        $evaluation->save();

        return $activity;
    }

    public function updatePaymentTerm(UpdatePaymentTermDTO $dto): ContractPaymentTerm
    {
        $paymentTerm = ContractPaymentTerm::whereCuid($dto->app_id)->first();
        $paymentTerm->update([
            'paid_amount' => $dto->nominal,
            'proof_of_payment' => $dto->proof_of_payment,
            'status' => 'Lunas',
            'updated_by' => auth()->guard('web')->user()->email,
            'payment_date' => Carbon::now(),
        ]);
        return $paymentTerm;
    }

    public function saveWorkItem(SaveWorkItemDTO $dto, string $activity_id): Activity
    {
        $loggedInUser = auth()->guard('web')->user();
        $activity = Activity::whereCuid($activity_id)->first();
        $newWorkItem = ActivityWorkList::create([
            'name' => $dto->name,
            'status' => $dto->status,
            'created_by' => $loggedInUser->email,
            'updated_by' => $loggedInUser->email,
        ]);
        $newWorkItem->activity()->associate($activity->id);
        $newWorkItem->save();
        return $activity;
    }

    public function deleteWorkItem(string $id): ActivityWorkList
    {
        $workItem = ActivityWorkList::where('app_id', $id)->first();
        if ($workItem->attachments) {
            $workItem->attachments->each(function ($attachment) {
                $attachment->delete();
            });
        }
        $workItem->delete();
        return $workItem;
    }

    public function changeWorkItemStatus(string $id, string $status): ActivityWorkList
    {
        $workItem = ActivityWorkList::where('app_id', $id)->first();
        $workItem->update(['status' => $status]);
        return $workItem;
    }

    public function insertWorkItemAttachment(string $id, array $attachment): ActivityWorkList
    {
        $loggedInUser = auth()->guard('web')->user();
        $workItem = ActivityWorkList::where('app_id', $id)->first();
        $newAttachment = ActivityWorkAttachment::create([
            'name' => $attachment['name'],
            'mime_type' => $attachment['mime_type'],
            'size' => $attachment['size'],
            'url' => $attachment['url'],
            'created_by' => $loggedInUser->email,
        ]);
        $newAttachment->activityWorkList()->associate($workItem->id);
        $newAttachment->save();
        return $workItem;
    }
}
