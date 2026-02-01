<?php

namespace App\Jobs;

use App\Models\Activity;
use Carbon\Carbon;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

class ChangeActivityStatusToOngoing implements ShouldQueue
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
        DB::transaction(function () {
            $today = now('Asia/Jakarta')->timezone('UTC');
            $activityIsActive = Activity::where('status', 'Belum Dimulai')
                ->where('start_date', '<=', $today)
                ->where('end_date', '>=', $today)
                ->get()
                ->all();

            if (!empty($activityIsActive)) {
                foreach ($activityIsActive as $activity) {
                    $activity->update(['status' => 'Berlangsung', 'updated_by' => 'system']);
                    Log::info('Activity is ongoing today!');
                }
            }
        });
    }
}
