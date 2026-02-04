<?php

namespace App\Jobs;

use App\Events\ActivityDeadlineEvent;
use App\Events\ActivityDeadlineH1Event;
use App\Models\Activity;
use App\Models\Notification;
use App\Models\User;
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

    public function createNotificationForExecutorAndApprover($activity, $actor_ids)
    {
        $end_date = Carbon::parse($activity->end_date)
            ->setTimezone('Asia/Jakarta')
            ->format('d/m/Y');

        $notification = Notification::create([
            'type' => 'Deadline Kegiatan',
            'title' => '<b>Deadline Kegiatan</b>',
            'body' => "Kegiatan <b>$activity->name</b> dengan ID Kegiatan <b>$activity->code</b> memiliki deadline pada <b>$end_date</b>",
            'created_by' => "system",
        ]);
        $notification->users()->attach($actor_ids, ['created_by' => "system"]);
    }

    /**
     * Execute the job.
     */
    public function handle(): void
    {
        $all_activity = Activity::with('cooperativeContract.approvals')->whereNot('status', 'Selesai')->get()->all();
        $today = Carbon::today('Asia/Jakarta');

        $activityWithThreeDayBeforeDeadline = [];
        $activityWithTwoDayBeforeDeadline = [];
        $activityWithOneDayBeforeDeadline = [];
        $activityWithDeadlineToday = [];
        foreach ($all_activity as $activity) {
            $deadline = Carbon::parse($activity->end_date)
                ->setTimezone('Asia/Jakarta')
                ->startOfDay();

            $executor = $activity->cooperativeContract->users()->wherePivot('status', 'executor from original initiator')->get()->all();
            $approvers = User::whereHas('roles', function ($query) {
                $query->where('name', 'approver');
            })->get()->all();

            $approverIds  = array_map(function ($approver) {
                return $approver->id;
            }, $approvers);

            $actor_ids = [];
            foreach ($executor as $user) {
                $actor_ids[] = $user->id;
            }

            $all_usersIds = array_merge($actor_ids, $approverIds);
            $daysUntilDeadline = $today->diffInDays($deadline, false);

            switch ($daysUntilDeadline) {
                case 3:
                    $this->createNotificationForExecutorAndApprover($activity, $all_usersIds);
                    $activityWithThreeDayBeforeDeadline[] = $activity;
                    break;
                case 2:
                    $this->createNotificationForExecutorAndApprover($activity, $all_usersIds);
                    $activityWithTwoDayBeforeDeadline[] = $activity;
                    break;
                case 1:
                    $this->createNotificationForExecutorAndApprover($activity, $all_usersIds);
                    $activityWithOneDayBeforeDeadline[] = $activity;
                    break;
                case 0:
                    $this->createNotificationForExecutorAndApprover($activity, $all_usersIds);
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
            event(new ActivityDeadlineEvent($activityWithDeadlineToday, $today->copy()->locale('id')->translatedFormat('d F Y')));
        }
    }
}
