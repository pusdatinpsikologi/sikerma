<?php

namespace App\Jobs;

use App\Events\ContractDeadlineHPlusEvent;
use App\Models\CooperativeContract;
use App\Models\Notification;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Queue\Middleware\RateLimited;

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

    /**
     * Get the middleware the job should pass through.
     *
     * @return array<int, object>
     */
    public function middleware(): array
    {
        return [new RateLimited('resend-mail')];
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
        $today = Carbon::today('Asia/Jakarta');
        $all_contract = CooperativeContract::with('approvals')
            ->whereRaw(
                "(finalization_deadline AT TIME ZONE 'UTC' AT TIME ZONE 'Asia/Jakarta')::date < ?",
                [$today->toDateString()]
            )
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
            $approver = User::where('email', $contract->approvals->first()->approver_email)->first();

            $actor_ids = [];
            foreach ($executor as $user) {
                $actor_ids[] = $user->id;
            }
            array_push($actor_ids, $approver->id);

            $daysUntilDeadline = (int) $deadline->diffInDays($today, false);

            switch ($daysUntilDeadline) {
                case 1:
                    $this->createNotificationForExecutorAndApprover($contract, $actor_ids);
                    $contractWithOneDayAfterDeadline[] = $contract;
                    break;
                case 2:
                    $this->createNotificationForExecutorAndApprover($contract, $actor_ids);
                    $contractWithTwoDayAfterDeadline[] = $contract;
                    break;
                case 3:
                    $this->createNotificationForExecutorAndApprover($contract, $actor_ids);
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
