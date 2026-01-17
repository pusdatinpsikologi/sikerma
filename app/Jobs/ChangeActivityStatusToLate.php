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
            $outdatedActivity = Activity::whereIn('status', ['Berlangsung', 'Belum Dimulai'])
                ->whereRaw(
                    "(end_date AT TIME ZONE 'UTC' AT TIME ZONE 'Asia/Jakarta')::date < ?",
                    [$today]
                )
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
