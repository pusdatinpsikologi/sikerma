<?php

namespace App\Jobs;

use App\Models\CooperativeContract;
use App\Models\Notification;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;

class SendContractDeadlineAfterForAppNotif implements ShouldQueue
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

        foreach ($all_contract as $contract) {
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
            $this->createNotificationForExecutorAndApprover($contract, $all_usersIds);
        }
    }
}
