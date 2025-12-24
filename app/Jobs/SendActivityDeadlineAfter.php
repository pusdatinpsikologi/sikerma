<?php

namespace App\Jobs;

use App\Events\ActivityDeadlineH1Event;
use App\Models\Activity;
use Carbon\Carbon;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;

class SendActivityDeadlineAfter implements ShouldQueue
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
        $all_activity = Activity::whereDate('end_date', '<', $today)
            ->get()
            ->all();

        $activityWithOneDayAfterDeadline = [];
        $activityWithTwoDayAfterDeadline = [];
        $activityWithThreeDayAfterDeadline = [];
        foreach ($all_activity as $activity) {
            $deadline = Carbon::parse($activity->end_date)
                ->setTimezone('Asia/Jakarta')
                ->startOfDay();

            $daysUntilDeadline = (int) $deadline->diffInDays($today, false);

            switch ($daysUntilDeadline) {
                case 1:
                    $activityWithOneDayAfterDeadline[] = $activity;
                    break;
                case 2:
                    $activityWithTwoDayAfterDeadline[] = $activity;
                    break;
                case 3:
                    $activityWithThreeDayAfterDeadline[] = $activity;
                    break;
            }
        }

        // Send events with the actual deadline dates
        if (!empty($activityWithOneDayAfterDeadline)) {
            event(new ActivityDeadlineH1Event(
                $activityWithOneDayAfterDeadline
            ));
        }
        if (!empty($activityWithTwoDayAfterDeadline)) {
            event(new ActivityDeadlineH1Event(
                $activityWithTwoDayAfterDeadline
            ));
        }
        if (!empty($activityWithThreeDayAfterDeadline)) {
            event(new ActivityDeadlineH1Event(
                $activityWithThreeDayAfterDeadline
            ));
        }
    }
}
