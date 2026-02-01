<?php

namespace App\Jobs;

use App\Models\CooperativeContract;
use Carbon\Carbon;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Queue\Middleware\RateLimited;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

class ChangeContractStatusToEnded implements ShouldQueue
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
            $activityIsActive = CooperativeContract::where('latest_status', 'Aktif')
                ->whereRaw(
                    "(end_date AT TIME ZONE 'UTC' AT TIME ZONE 'Asia/Jakarta')::date < ?",
                    [$today]
                )
                ->get()
                ->all();

            if (!empty($activityIsActive)) {
                foreach ($activityIsActive as $activity) {
                    $activity->update(['latest_status' => 'Berakhir', 'updated_by' => 'system']);
                    Log::info('Contract has expired!');
                }
            }
        });
    }
}
