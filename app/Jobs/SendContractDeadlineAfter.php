<?php

namespace App\Jobs;

use App\Events\ContractDeadlineHPlusEvent;
use App\Models\CooperativeContract;
use App\Models\Notification;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;

class SendContractDeadlineAfter implements ShouldQueue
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
        $today = now('Asia/Jakarta')
            ->startOfDay()
            ->timezone('UTC');

        $all_contract = CooperativeContract::with('approvals')
            ->where('finalization_deadline', '<', $today)
            ->whereIn('latest_status', ['Review', 'Proses Finalisasi'])
            ->get()
            ->all();

        $contractWithOneDayAfterDeadline = [];
        $contractWithTwoDayAfterDeadline = [];
        $contractWithThreeDayAfterDeadline = [];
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
            $daysUntilDeadline = (int) $deadline->diffInDays($today, false);

            switch ($daysUntilDeadline) {
                case 1:
                    $this->createNotificationForExecutorAndApprover($contract, $all_usersIds);
                    $contractWithOneDayAfterDeadline[] = $contract;
                    break;
                case 2:
                    $this->createNotificationForExecutorAndApprover($contract, $all_usersIds);
                    $contractWithTwoDayAfterDeadline[] = $contract;
                    break;
                case 3:
                    $this->createNotificationForExecutorAndApprover($contract, $all_usersIds);
                    $contractWithThreeDayAfterDeadline[] = $contract;
                    break;
            }
        }

        // Send events with the actual deadline dates
        if (!empty($contractWithOneDayAfterDeadline)) {
            event(new ContractDeadlineHPlusEvent(
                $contractWithOneDayAfterDeadline
            ));
        }
        if (!empty($contractWithTwoDayAfterDeadline)) {
            event(new ContractDeadlineHPlusEvent(
                $contractWithTwoDayAfterDeadline
            ));
        }
        if (!empty($contractWithThreeDayAfterDeadline)) {
            event(new ContractDeadlineHPlusEvent(
                $contractWithThreeDayAfterDeadline
            ));
        }
    }
}
