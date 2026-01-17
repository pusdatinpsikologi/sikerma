<?php

namespace App\Jobs;

use App\Models\Activity;
use Carbon\Carbon;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Queue\Middleware\RateLimited;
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
     * Get the middleware the job should pass through.
     *
     * @return array<int, object>
     */
    public function middleware(): array
    {
        return [new RateLimited('resend-mail')];
    }

    /**
     * Execute the job.
     */
    public function handle(): void
    {
        DB::transaction(function () {
            $today = Carbon::today('Asia/Jakarta')->toDateString();
            $activityIsActive = Activity::where('status', 'Belum Dimulai')
                ->whereRaw(
                    "? BETWEEN
                        (start_date AT TIME ZONE 'UTC' AT TIME ZONE 'Asia/Jakarta')::date
                        AND
                        (end_date AT TIME ZONE 'UTC' AT TIME ZONE 'Asia/Jakarta')::date",
                    [$today]
                )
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
