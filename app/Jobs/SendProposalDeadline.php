<?php

namespace App\Jobs;

use App\Events\ProposalDeadlineEvent;
use App\Events\ProposalDeadlineH1Event;
use App\Models\Notification;
use App\Models\ProposalSubmission;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;

class SendProposalDeadline implements ShouldQueue
{
    use Queueable;

    /**
     * Create a new job instance.
     */
    public function __construct()
    {
        //
    }

    public function createNotificationForApproverBeforeDeadline($proposal, $approvers)
    {
        $formattedDate = Carbon::parse($proposal->submission_response_deadline)
            ->setTimezone('Asia/Jakarta')
            ->format('d/m/Y');

        foreach ($approvers as $approver) {
            $notification = Notification::create([
                'type' => 'Usulan akan Tenggat Waktu',
                'title' => '<b>Usulan akan Tenggat Waktu</b>',
                'body' => "Usulan <b>$proposal->cooperation_name</b> dengan ID Pengajuan <b>$proposal->code</b> akan mencapai tenggat waktu pada <b>$formattedDate</b>. Mohon segera ditindaklanjuti.",
                'created_by' => "system",
            ]);
            $notification->users()->attach([$approver->id], ['created_by' => "system"]);
        }
    }

    public function createNotificationForApproverAtDeadline($proposal, $approvers)
    {
        foreach ($approvers as $approver) {
            $notification = Notification::create([
                'type' => 'Usulan Berakhir',
                'title' => '<b>Usulan Berakhir</b>',
                'body' => "Usulan <b>$proposal->cooperation_name</b> dengan ID Pengajuan <b>$proposal->code</b> telah berakhir. Mohon segera ditindaklanjuti.",
                'created_by' => "system",
            ]);
            $notification->users()->attach([$approver->id], ['created_by' => "system"]);
        }
    }

    /**
     * Execute the job.
     */
    public function handle(): void
    {
        $all_proposal = ProposalSubmission::with('approvals')
            ->where('latest_status', 'Menunggu Persetujuan')
            ->get()->all();
        $today = Carbon::today('Asia/Jakarta');

        foreach ($all_proposal as $proposal) {
            $deadline = Carbon::parse($proposal->submission_response_deadline)
                ->setTimezone('Asia/Jakarta')
                ->startOfDay();

            $approvers = User::whereHas('roles', function ($query) {
                $query->where('name', 'approver');
            })->get()->all();
            $daysUntilDeadline = $today->diffInDays($deadline, false);

            switch ($daysUntilDeadline) {
                case 3:
                    $this->createNotificationForApproverBeforeDeadline($proposal, $approvers);
                    $proposalWithThreeDayBeforeDeadline[] = $proposal;
                    break;
                case 2:
                    $this->createNotificationForApproverBeforeDeadline($proposal, $approvers);
                    $proposalWithTwoDayBeforeDeadline[] = $proposal;
                    break;
                case 1:
                    $this->createNotificationForApproverBeforeDeadline($proposal, $approvers);
                    $proposalWithOneDayBeforeDeadline[] = $proposal;
                    break;
                case 0:
                    $this->createNotificationForApproverAtDeadline($proposal, $approvers);
                    $proposalWithDeadlineToday[] = $proposal;
                    break;
            }
        }

        // Send events with the actual deadline dates
        if (!empty($proposalWithThreeDayBeforeDeadline)) {
            event(new ProposalDeadlineH1Event(
                $proposalWithThreeDayBeforeDeadline,
                $today->copy()->locale('id')->translatedFormat('d F Y')
            ));
        }
        if (!empty($proposalWithTwoDayBeforeDeadline)) {
            event(new ProposalDeadlineH1Event(
                $proposalWithTwoDayBeforeDeadline,
                $today->copy()->locale('id')->translatedFormat('d F Y')
            ));
        }
        if (!empty($proposalWithOneDayBeforeDeadline)) {
            event(new ProposalDeadlineH1Event(
                $proposalWithOneDayBeforeDeadline,
                $today->copy()->locale('id')->translatedFormat('d F Y')
            ));
        }
        if (!empty($proposalWithDeadlineToday)) {
            event(new ProposalDeadlineEvent($proposalWithDeadlineToday, $today->copy()->locale('id')->translatedFormat('d F Y')));
        }
    }
}
