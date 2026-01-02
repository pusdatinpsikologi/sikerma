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
     * Execute the job.
     */
    public function handle(): void
    {
        DB::transaction(function () {
            $today = Carbon::today('Asia/Jakarta');
            $outdatedProposal = ProposalSubmission::with(['approvals', 'users'])
                ->where('submission_response_deadline', '<', $today)
                ->where('latest_status', 'Menunggu Persetujuan')
                ->get()
                ->filter(function ($submission) use ($today) {
                    return $submission->submission_response_deadline
                        ->setTimezone('Asia/Jakarta')
                        ->startOfDay()
                        ->lt($today);
                });

            dd($outdatedProposal);
            if (!empty($outdatedProposal)) {
                foreach ($outdatedProposal as $proposal) {
                    // create approval log
                    $approval = ProposalSubmissionApproval::create([
                        'approver_email' => 'venturralevel@gmail.com',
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
