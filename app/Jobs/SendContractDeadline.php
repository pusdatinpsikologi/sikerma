<?php

namespace App\Jobs;

use App\Events\ContractDeadlineH1Event;
use App\Models\CooperativeContract;
use App\Models\Notification;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;

class SendContractDeadline implements ShouldQueue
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
        $finalization_deadline = Carbon::parse($contract->finalization_deadline)
            ->setTimezone('Asia/Jakarta')
            ->format('d/m/Y');

        $notification = Notification::create([
            'type' => 'Kontrak Deadline',
            'title' => '<b>Kontrak Deadline</b>',
            'body' => "Deadline Finalisasi Kontrak <b>$contract->cooperation_name</b> dengan ID Perjanjian <b>$contract->code</b> pada <b>$finalization_deadline</b>. Segera finalisasi kontrak",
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
            ->whereIn('latest_status', ['Review', 'Proses Finalisasi'])
            ->get()
            ->all();
        $today = Carbon::today('Asia/Jakarta');

        $contractWithThreeDayBeforeDeadline = [];
        $contractWithTwoDayBeforeDeadline = [];
        $contractWithOneDayBeforeDeadline = [];
        $contractWithDeadlineToday = [];
        foreach ($all_contract as $contract) {
            $deadline = Carbon::parse($contract->finalization_deadline)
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
                    $this->createNotificationForExecutorAndApprover($contract, $all_usersIds);
                    $contractWithDeadlineToday[] = $contract;
                    break;
            }
        }

        // Send events with the actual deadline dates
        if (!empty($contractWithThreeDayBeforeDeadline)) {
            event(new ContractDeadlineH1Event(
                $contractWithThreeDayBeforeDeadline,
                $today->copy()->locale('id')->translatedFormat('d F Y')
            ));
        }
        if (!empty($contractWithTwoDayBeforeDeadline)) {
            event(new ContractDeadlineH1Event(
                $contractWithTwoDayBeforeDeadline,
                $today->copy()->locale('id')->translatedFormat('d F Y')
            ));
        }
        if (!empty($contractWithOneDayBeforeDeadline)) {
            event(new ContractDeadlineH1Event(
                $contractWithOneDayBeforeDeadline,
                $today->copy()->locale('id')->translatedFormat('d F Y')
            ));
        }
        if (!empty($contractWithDeadlineToday)) {
            event(new ContractDeadlineH1Event($contractWithDeadlineToday, $today->copy()->locale('id')->translatedFormat('d F Y')));
        }
    }
}
