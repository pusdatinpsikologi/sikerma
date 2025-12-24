<?php

namespace App\Jobs;

use App\Events\ActivityDeadlineH1Event;
use App\Models\Activity;
use Carbon\Carbon;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;

class SendActivityDeadline implements ShouldQueue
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
        $all_activity = Activity::all();
        $today = Carbon::today('Asia/Jakarta');

        $activityWithThreeDayBeforeDeadline = [];
        $activityWithTwoDayBeforeDeadline = [];
        $activityWithOneDayBeforeDeadline = [];
        $activityWithDeadlineToday = [];
        foreach ($all_activity as $activity) {
            $deadline = Carbon::parse($activity->end_date)
                ->setTimezone('Asia/Jakarta')
                ->startOfDay();

            $daysUntilDeadline = $today->diffInDays($deadline, false);

            switch ($daysUntilDeadline) {
                case 3:
                    $activityWithThreeDayBeforeDeadline[] = $activity;
                    break;
                case 2:
                    $activityWithTwoDayBeforeDeadline[] = $activity;
                    break;
                case 1:
                    $activityWithOneDayBeforeDeadline[] = $activity;
                    break;
                case 0:
                    $activityWithDeadlineToday[] = $activity;
                    break;
            }
        }

        // Send events with the actual deadline dates
        if (!empty($activityWithThreeDayBeforeDeadline)) {
            event(new ActivityDeadlineH1Event(
                $activityWithThreeDayBeforeDeadline,
                $today->copy()->locale('id')->translatedFormat('d F Y')
            ));
        }
        if (!empty($activityWithTwoDayBeforeDeadline)) {
            event(new ActivityDeadlineH1Event(
                $activityWithTwoDayBeforeDeadline,
                $today->copy()->locale('id')->translatedFormat('d F Y')
            ));
        }
        if (!empty($activityWithOneDayBeforeDeadline)) {
            event(new ActivityDeadlineH1Event(
                $activityWithOneDayBeforeDeadline,
                $today->copy()->locale('id')->translatedFormat('d F Y')
            ));
        }
        if (!empty($activityWithDeadlineToday)) {
            event(new ActivityDeadlineH1Event($activityWithDeadlineToday, $today->copy()->locale('id')->translatedFormat('d F Y')));
        }
    }
}
