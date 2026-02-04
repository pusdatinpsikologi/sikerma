<?php

namespace App\Jobs;

use App\Events\CanceledProposalAutomaticallyEvent;
use App\Events\CanceledProposalAutomaticallyForApproverEvent;
use App\Models\Notification;
use App\Models\ProposalSubmission;
use App\Models\ProposalSubmissionApproval;
use App\Models\User;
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
            $today = now('Asia/Jakarta')
                ->startOfDay()
                ->timezone('UTC');

            $outdatedProposal = ProposalSubmission::with(['approvals', 'users'])
                ->whereIn('latest_status', ['Menunggu Persetujuan', 'Revisi'])
                ->where('submission_response_deadline', '<', $today)
                ->get()
                ->all();

            if (!empty($outdatedProposal)) {
                $approvers = User::whereHas('roles', function ($query) {
                    $query->where('name', 'approver');
                })->get()->all();

                $userIds  = array_map(function ($approver) {
                    return $approver->id;
                }, $approvers);

                event(new CanceledProposalAutomaticallyForApproverEvent($outdatedProposal)); // send email for all approver

                foreach ($outdatedProposal as $proposal) {
                    // create approval log
                    $approval = ProposalSubmissionApproval::create([
                        'status' => 'Dibatalkan',
                        'notes' => 'Pengajuan dibatalkan otomatis oleh sistem',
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
                    array_push($userIds, $initiator->id);
                    $notification->users()->attach($userIds, ['created_by' => "system"]);
                    event(new CanceledProposalAutomaticallyEvent($proposal)); // send email to initiator
                    $proposal->delete();
                    Log::info('Proposal is canceled automatically');
                }
            }
        });
    }
}
