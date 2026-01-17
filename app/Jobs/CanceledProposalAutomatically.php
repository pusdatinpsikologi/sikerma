<?php

namespace App\Jobs;

use App\Events\CanceledProposalAutomaticallyEvent;
use App\Models\Notification;
use App\Models\ProposalSubmission;
use App\Models\ProposalSubmissionApproval;
use App\Models\User;
use Carbon\Carbon;
use Illuminate\Contracts\Queue\ShouldQueue;
use Illuminate\Foundation\Queue\Queueable;
use Illuminate\Queue\Middleware\RateLimited;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Log;

class CanceledProposalAutomatically implements ShouldQueue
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
            $outdatedProposal = ProposalSubmission::with(['approvals', 'users'])
                ->where('latest_status', 'Menunggu Persetujuan')
                ->whereRaw(
                    "(submission_response_deadline AT TIME ZONE 'UTC' AT TIME ZONE 'Asia/Jakarta')::date < ?",
                    [$today]
                )
                ->get()
                ->all();

            if (!empty($outdatedProposal)) {
                foreach ($outdatedProposal as $proposal) {
                    // create approval log
                    $approver_email = User::whereHas('roles', function ($query) {
                        $query->where('name', 'approver');
                    })->first()->email;
                    $approval = ProposalSubmissionApproval::create([
                        'approver_email' => $approver_email,
                        'status' => 'Dibatalkan',
                        'notes' => 'Pengajuan dibatalkan oleh otomatis oleh sistem',
                        'created_by' => 'system',
                    ]);
                    $approval->proposalSubmission()->associate($proposal->id);
                    $approval->save();
                    $proposal->update(['latest_status' => 'Dibatalkan', 'updated_by' => 'system']);

                    // create notification for approver and initiator
                    $notification = Notification::create([
                        'type' => 'Usulan Dibatalkan Otomatis',
                        'title' => '<b>Usulan Dibatalkan Otomatis</b>',
                        'body' => "Usulan <b>$proposal->cooperation_name</b> dengan ID Pengajuan <b>$proposal->code</b> dibatalkan otomatis oleh sistem karena melewati tenggat waktu yang ditentukan.",
                        'created_by' => "system",
                    ]);
                    $initiator = User::where('email', $proposal->created_by)->first();
                    $approver = User::where('email', $proposal->approvals->first()->approver_email)->first();
                    $notification->users()->attach([$initiator->id, $approver->id,], ['created_by' => "system"]);

                    event(new CanceledProposalAutomaticallyEvent($proposal));
                    $proposal->delete();
                    Log::info('Proposal is canceled automatically');
                }
            }
        });
    }
}
