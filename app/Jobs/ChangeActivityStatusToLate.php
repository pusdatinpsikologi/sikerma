<?php

namespace App\Jobs;

use App\Models\Activity;
use Carbon\Carbon;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Queue\Middleware\RateLimited;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

class ChangeActivityStatusToLate implements ShouldQueue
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
            $today = now('Asia/Jakarta')
                ->startOfDay()
                ->timezone('UTC');

            $outdatedActivity = Activity::whereIn('status', ['Berlangsung', 'Belum Dimulai'])
                ->where('end_date', '<', $today)
                ->get()
                ->all();

            if (!empty($outdatedActivity)) {
                foreach ($outdatedActivity as $activity) {
                    $activity->update(['status' => 'Terlambat', 'updated_by' => 'system']);
                    Log::info('Activity was late!');
                }
            }
        });
    }
}
