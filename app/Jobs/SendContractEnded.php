<?php

namespace App\Jobs;

use App\Events\ContractEndedEvent;
use App\Models\CooperativeContract;
use App\Models\Notification;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;

class SendContractEnded implements ShouldQueue
{
    use Queueable;

    /**
     * Create a new job instance.
     */
    public function __construct()
    {
        //
    }

    public function createNotificationForExecutorAndApprover($contract, $actor_ids)
    {
        $end_date = Carbon::parse($contract->end_date)
            ->setTimezone('Asia/Jakarta')
            ->format('d/m/Y');

        $notification = Notification::create([
            'type' => 'Kontrak Berakhir',
            'title' => '<b>Kontrak Berakhir</b>',
            'body' => "Kontrak <b>$contract->cooperation_name</b> dengan ID Perjanjian <b>$contract->code</b> berakhir pada $end_date.",
            'created_by' => "system",
        ]);
        $notification->users()->attach($actor_ids, ['created_by' => "system"]);
    }

    /**
     * Execute the job.
     */
    public function handle(): void
    {
        $all_contract = CooperativeContract::with('approvals')
            ->where('latest_status', 'Aktif')
            ->get()->all();
        $today = Carbon::today('Asia/Jakarta');

        $contractWithThreeDayBeforeDeadline = [];
        $contractWithTwoDayBeforeDeadline = [];
        $contractWithOneDayBeforeDeadline = [];
        foreach ($all_contract as $contract) {
            $deadline = Carbon::parse($contract->end_date)
                ->setTimezone('Asia/Jakarta')
                ->startOfDay();

            $executor = $contract->users()->wherePivot('status', 'executor from original initiator')->get()->all();
            $approvers = User::whereHas('roles', function ($query) {
                $query->where('name', 'approver');
            })->get()->all();

            $approverIds  = array_map(function ($approver) {
                return $approver->id;
            }, $approvers);

            $actor_ids = [];
            foreach ($executor as $user) {
                $actor_ids[] = $user->id;
            }

            $all_usersIds = array_merge($actor_ids, $approverIds);
            $daysUntilDeadline = $today->diffInDays($deadline, false);

            switch ($daysUntilDeadline) {
                case 3:
                    $this->createNotificationForExecutorAndApprover($contract, $all_usersIds);
                    $contractWithThreeDayBeforeDeadline[] = $contract;
                    break;
                case 2:
                    $this->createNotificationForExecutorAndApprover($contract, $all_usersIds);
                    $contractWithTwoDayBeforeDeadline[] = $contract;
                    break;
                case 1:
                    $this->createNotificationForExecutorAndApprover($contract, $all_usersIds);
                    $contractWithOneDayBeforeDeadline[] = $contract;
                    break;
                case 0:
            }
        }

        // Send events with the actual deadline dates
        if (!empty($contractWithThreeDayBeforeDeadline)) {
            event(new ContractEndedEvent(
                $contractWithThreeDayBeforeDeadline,
                $today->copy()->locale('id')->translatedFormat('d F Y')
            ));
        }
        if (!empty($contractWithTwoDayBeforeDeadline)) {
            event(new ContractEndedEvent(
                $contractWithTwoDayBeforeDeadline,
                $today->copy()->locale('id')->translatedFormat('d F Y')
            ));
        }
        if (!empty($contractWithOneDayBeforeDeadline)) {
            event(new ContractEndedEvent(
                $contractWithOneDayBeforeDeadline,
                $today->copy()->locale('id')->translatedFormat('d F Y')
            ));
        }
    }
}
