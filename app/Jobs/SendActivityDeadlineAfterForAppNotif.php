<?php

namespace App\Jobs;

use App\Models\Activity;
use App\Models\Notification;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;

class SendActivityDeadlineAfterForAppNotif implements ShouldQueue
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

        foreach ($all_activity as $activity) {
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
            $this->createNotificationForExecutorAndApprover($activity, $all_usersIds);
        }
    }
}
