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
use Illuminate\Queue\Middleware\RateLimited;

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

    /**
     * Get the middleware the job should pass through.
     *
     * @return array<int, object>
     */
    public function middleware(): array
    {
        return [new RateLimited('resend-mail')];
    }

    public function createNotificationForApproverBeforeDeadline($proposal, $approver)
    {
        $formattedDate = Carbon::parse($proposal->submission_response_deadline)
            ->setTimezone('Asia/Jakarta')
            ->format('d/m/Y');

        $notification = Notification::create([
            'type' => 'Usulan akan Tenggat Waktu',
            'title' => '<b>Usulan akan Tenggat Waktu</b>',
            'body' => "Usulan <b>$proposal->cooperation_name</b> dengan ID Pengajuan <b>$proposal->code</b> akan mencapai tenggat waktu pada <b>$formattedDate</b>. Mohon segera ditindaklanjuti.",
            'created_by' => "system",
        ]);
        $notification->users()->attach([$approver->id], ['created_by' => "system"]);
    }

    public function createNotificationForApproverAtDeadline($proposal, $approver)
    {
        $notification = Notification::create([
            'type' => 'Usulan Masuk Tenggat Waktu',
            'title' => '<b>Usulan Masuk Tenggat Waktu</b>',
            'body' => "Usulan <b>$proposal->cooperation_name</b> dengan ID Pengajuan <b>$proposal->code</b> akan berakhir <b>HARI INI</b>. Segera tindaklanjuti agar tidak dibatalkan otomatis oleh sistem.",
            'created_by' => "system",
        ]);
        $notification->users()->attach([$approver->id], ['created_by' => "system"]);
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

            $approver = User::where('email', $proposal->approvals->first()->approver_email)->first();
            $daysUntilDeadline = $today->diffInDays($deadline, false);

            switch ($daysUntilDeadline) {
                case 3:
                    $this->createNotificationForApproverBeforeDeadline($proposal, $approver);
                    $proposalWithThreeDayBeforeDeadline[] = $proposal;
                    break;
                case 2:
                    $this->createNotificationForApproverBeforeDeadline($proposal, $approver);
                    $proposalWithTwoDayBeforeDeadline[] = $proposal;
                    break;
                case 1:
                    $this->createNotificationForApproverBeforeDeadline($proposal, $approver);
                    $proposalWithOneDayBeforeDeadline[] = $proposal;
                    break;
                case 0:
                    $this->createNotificationForApproverAtDeadline($proposal, $approver);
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
