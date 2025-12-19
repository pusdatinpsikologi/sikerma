<?php

namespace App\Jobs;

use App\Events\ContractDeadlineHPlusEvent;
use App\Models\CooperativeContract;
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

    /**
     * Execute the job.
     */
    public function handle(): void
    {
        $today = Carbon::today('Asia/Jakarta');
        $all_contract = CooperativeContract::with('approvals')
            ->whereDate('finalization_deadline', '<', $today)
            ->get()
            ->all();

        $contractWithOneDayAfterDeadline = [];
        $contractWithTwoDayAfterDeadline = [];
        $contractWithThreeDayAfterDeadline = [];
        foreach ($all_contract as $contract) {
            $deadline = Carbon::parse($contract->finalization_deadline)
                ->setTimezone('Asia/Jakarta')
                ->startOfDay();

            $daysUntilDeadline = (int) $deadline->diffInDays($today, false);

            switch ($daysUntilDeadline) {
                case 1:
                    $contractWithOneDayAfterDeadline[] = $contract;
                    break;
                case 2:
                    $contractWithTwoDayAfterDeadline[] = $contract;
                    break;
                case 3:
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
