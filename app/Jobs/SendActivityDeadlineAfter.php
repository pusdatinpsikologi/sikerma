<?php

namespace App\Jobs;

use App\Events\ActivityDeadlineEvent;
use App\Models\Activity;
use App\Models\Notification;
use App\Models\User;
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
        $today = now('Asia/Jakarta')
            ->startOfDay()
            ->timezone('UTC');

        $all_activity = Activity::with('cooperativeContract.approvals')->whereNot('status', 'Selesai')
            ->where('end_date', '<', $today)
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
            $daysUntilDeadline = (int) $deadline->diffInDays($today, false);

            switch ($daysUntilDeadline) {
                case 1:
                    $this->createNotificationForExecutorAndApprover($activity, $all_usersIds);
                    $activityWithOneDayAfterDeadline[] = $activity;
                    break;
                case 2:
                    $this->createNotificationForExecutorAndApprover($activity, $all_usersIds);
                    $activityWithTwoDayAfterDeadline[] = $activity;
                    break;
                case 3:
                    $this->createNotificationForExecutorAndApprover($activity, $all_usersIds);
                    $activityWithThreeDayAfterDeadline[] = $activity;
                    break;
            }
        }

        // Send events with the actual deadline dates
        // if (!empty($activityWithOneDayAfterDeadline)) {
        //     event(new ActivityDeadlineEvent(
        //         $activityWithOneDayAfterDeadline
        //     ));
        // }
        // if (!empty($activityWithTwoDayAfterDeadline)) {
        //     event(new ActivityDeadlineEvent(
        //         $activityWithTwoDayAfterDeadline
        //     ));
        // }
        // if (!empty($activityWithThreeDayAfterDeadline)) {
        //     event(new ActivityDeadlineEvent(
        //         $activityWithThreeDayAfterDeadline
        //     ));
        // }
    }
}
