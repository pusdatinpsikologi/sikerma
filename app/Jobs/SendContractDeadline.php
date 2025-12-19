<?php

namespace App\Jobs;

use App\Events\ContractDeadlineH1Event;
use App\Models\CooperativeContract;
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

    /**
     * Execute the job.
     */
    public function handle(): void
    {
        $all_contract = CooperativeContract::with('approvals')->get()->all();
        $today = Carbon::today('Asia/Jakarta');

        $contractWithThreeDayBeforeDeadline = [];
        $contractWithTwoDayBeforeDeadline = [];
        $contractWithOneDayBeforeDeadline = [];
        $contractWithDeadlineToday = [];
        foreach ($all_contract as $contract) {
            $deadline = Carbon::parse($contract->finalization_deadline)
                ->setTimezone('Asia/Jakarta')
                ->startOfDay();

            $daysUntilDeadline = $today->diffInDays($deadline, false);

            switch ($daysUntilDeadline) {
                case 3:
                    $contractWithThreeDayBeforeDeadline[] = $contract;
                    break;
                case 2:
                    $contractWithTwoDayBeforeDeadline[] = $contract;
                    break;
                case 1:
                    $contractWithOneDayBeforeDeadline[] = $contract;
                    break;
                case 0:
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
