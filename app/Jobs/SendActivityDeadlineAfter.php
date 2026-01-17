<?php

namespace App\Jobs;

use App\Events\ActivityDeadlineH1Event;
use App\Models\Activity;
use App\Models\Notification;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Queue\Middleware\RateLimited;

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
     * Get the middleware the job should pass through.
     *
     * @return array<int, object>
     */
    public function middleware(): array
    {
        return [new RateLimited('resend-mail')];
    }

    public function createNotificationForExecutorAndApprover($activity, $actor_ids)
    {
        $notification = Notification::create([
            'type' => 'Deadline Kegiatan',
            'title' => '<b>Deadline Kegiatan</b>',
            'body' => "Deadline Kegiatan <b>$activity->name</b> dengan ID Kegiatan <b>$activity->code</b>. Segera selesaikan kegiatan dan lampirkan laporan hasil kegiatan",
            'created_by' => "system",
        ]);
        $notification->users()->attach($actor_ids, ['created_by' => "system"]);
    }

    /**
     * Execute the job.
     */
    public function handle(): void
    {
        $today = Carbon::today('Asia/Jakarta');
        $all_activity = Activity::with('cooperativeContract.approvals')->whereNot('status', 'Selesai')
            ->whereRaw(
                "(end_date AT TIME ZONE 'UTC' AT TIME ZONE 'Asia/Jakarta')::date < ?",
                [$today->toDateString()]
            )
            ->get()
            ->all();

        $activityWithOneDayAfterDeadline = [];
        $activityWithTwoDayAfterDeadline = [];
        $activityWithThreeDayAfterDeadline = [];
        foreach ($all_activity as $activity) {
            $deadline = Carbon::parse($activity->end_date)
                ->setTimezone('Asia/Jakarta')
                ->startOfDay();

            $executor = $activity->cooperativeContract->users()->wherePivot('status', 'executor from original initiator')->get()->all();
            $approver = User::where('email', $activity->cooperativeContract->approvals->last()->approver_email)->first();

            $actor_ids = [];
            foreach ($executor as $user) {
                $actor_ids[] = $user->id;
            }
            array_push($actor_ids, $approver->id);
            $daysUntilDeadline = $today->diffInDays($deadline, false);
            $daysUntilDeadline = (int) $deadline->diffInDays($today, false);

            switch ($daysUntilDeadline) {
                case 1:
                    $this->createNotificationForExecutorAndApprover($activity, $actor_ids);
                    $activityWithOneDayAfterDeadline[] = $activity;
                    break;
                case 2:
                    $this->createNotificationForExecutorAndApprover($activity, $actor_ids);
                    $activityWithTwoDayAfterDeadline[] = $activity;
                    break;
                case 3:
                    $this->createNotificationForExecutorAndApprover($activity, $actor_ids);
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
