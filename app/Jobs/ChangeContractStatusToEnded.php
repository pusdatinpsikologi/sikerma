<?php

namespace App\Jobs;

use App\Models\CooperativeContract;
use Carbon\Carbon;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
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
     * Execute the job.
     */
    public function handle(): void
    {
        DB::transaction(function () {
            $today = now('Asia/Jakarta')
                ->startOfDay()
                ->timezone('UTC');

            $activityIsActive = CooperativeContract::where('latest_status', 'Aktif')
                ->where('end_date', '<', $today)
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
