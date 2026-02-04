<?php

namespace App\Repository;

use App\DTO\Request\ReviewProposalDTO;
use App\DTO\Request\SubmitProposalDTO;
use App\Events\SubmitAfterRevisionEvent;
use App\Models\Notification;
use App\Models\ProposalSubmission;
use App\Models\ProposalSubmissionApproval;
use App\Models\ProposalSubmissionDocument;
use App\Models\User;
use App\Services\UtilService;
use Illuminate\Http\Request;

class ProposalSubmissionRepository
{
    public function __construct(private readonly UtilService $util) {}

    public function insertProposal(SubmitProposalDTO $dto): ProposalSubmission
    {
        $initiator = auth()->guard('web')->user();
        // store proposal submission first
        $newProposal =  ProposalSubmission::create([
            "code" => $this->util->generateUniqueCode(),
            "cooperation_area" => $dto->cooperation_area,
            "cooperation_activity" => $dto->cooperation_activity,
            "submission_response_deadline" => $dto->submission_response_deadline,
            "cooperation_name" => $dto->cooperation_name,
            "cooperation_scope" => $dto->cooperation_scope,
            "cooperation_period_in_numeric" => $dto->cooperation_period_in_numeric,
            "cooperation_period_in_text" => $dto->cooperation_period_in_text,
            "funding_type" => $dto->funding_type,
            "cooperation_value" => $dto->cooperation_value,
            "contract_type" => $dto->contract_type,
            "created_by" => $initiator->email,
        ]);
        // first store for the initiator,
        $newProposal->users()->attach(
            $initiator->id,
            [
                'status' => 'original initiator',
                'created_by' => $initiator->email,
            ]
        );
        // store proposal submission person in charge (if any)
        if ($dto->partners) {
            foreach ($dto->partners as $partner) {
                // get person in charge
                $personInCharge = User::where('app_id', $partner['pic_id'])->first();
                $newProposal->personInCharges()->attach($personInCharge->id, ['created_by' => $initiator->email]);
                $newProposal->users()->attach(
                    $personInCharge->id,
                    [
                        'status' => 'executor from original initiator',
                        'created_by' => $initiator->email,
                    ]
                ); // then share for the person in charge
            }
        }
        // then store proposal submission approvals
        $approver_email = User::whereHas('roles', function ($query) {
            $query->where('name', 'approver');
        })->get();

        $firstApproval = ProposalSubmissionApproval::create([
            'created_by' => $initiator->email,
        ]);
        $firstApproval->proposalSubmission()->associate($newProposal->id);

        $allUsersIDs = [];
        $approver_email->each(function ($approver) use (&$allUsersIDs) {
            $allUsersIDs[] = $approver->id;
        });

        // also store the documents
        $newDocument = ProposalSubmissionDocument::create([
            'name' => $dto->documents['name'],
            'mime_type' => $dto->documents['mime_type'],
            'size' => $dto->documents['size'],
            'url' => $dto->documents['url'],
            'type' => 'cooperative document',
            'created_by' => $initiator->email,
        ]);
        $newDocument->proposalSubmission()->associate($newProposal->id);
        $newDocument->save();

        if ($dto->draft_contract) {
            $newDraftContract = ProposalSubmissionDocument::create([
                'name' => $dto->draft_contract['name'],
                'mime_type' => $dto->draft_contract['mime_type'],
                'size' => $dto->draft_contract['size'],
                'url' => $dto->draft_contract['url'],
                'type' => 'cooperative draft contract',
                'created_by' => $initiator->email,

            ]);
            $newDraftContract->proposalSubmission()->associate($newProposal->id);
            $newDraftContract->save();
        }

        if ($dto->attachments) {
            foreach ($dto->attachments as $attachment) {
                $newAttachment = ProposalSubmissionDocument::create([
                    'name' => $attachment['name'],
                    'mime_type' => $attachment['mime_type'],
                    'size' => $attachment['size'],
                    'url' => $attachment['url'],
                    'type' => 'cooperative attachment',
                    'created_by' => $initiator->email,

                ]);
                $newAttachment->proposalSubmission()->associate($newProposal->id);
                $newAttachment->save();
            }
        }

        $firstApproval->save();

        // create notification
        $notification = Notification::create([
            'type' => 'Usulan Baru',
            'title' => '<b>Usulan Baru</b>',
            'body' => "<b>Usulan baru diajukan</b> oleh $initiator->name dengan perihal kerja sama <b>$newProposal->cooperation_name</b> dengan ID Pengajuan <b>$newProposal->code</b>.",
            'created_by' => $initiator->email,
        ]);
        array_push($allUsersIDs, $initiator->id);
        $notification->users()->attach($allUsersIDs, ['created_by' => $initiator->email]); // send notif to initiator and approver
        $notification->save();

        // finally, return the new proposal
        return $newProposal;
    }

    public function updateProposalByInitiator(SubmitProposalDTO $dto): ProposalSubmission
    {
        $initiator = auth()->guard('web')->user();
        $proposal = ProposalSubmission::where('app_id', $dto->app_id)->first();
        $proposal->update([
            'cooperation_area' => $dto->cooperation_area,
            'cooperation_activity' => $dto->cooperation_activity,
            'submission_response_deadline' => $dto->submission_response_deadline,
            'cooperation_name' => $dto->cooperation_name,
            'cooperation_scope' => $dto->cooperation_scope,
            'cooperation_period_in_numeric' => $dto->cooperation_period_in_numeric,
            'cooperation_period_in_text' => $dto->cooperation_period_in_text,
            'funding_type' => $dto->funding_type,
            'cooperation_value' => $dto->cooperation_value,
            'contract_type' => $dto->contract_type,
            'latest_status' => 'Menunggu Persetujuan',
            'updated_by' => $initiator->email,
        ]);

        if ($dto->partners) {
            $personInCharge = [];
            foreach ($dto->partners as $partner) {
                array_push($personInCharge, User::where('app_id', $partner['pic_id'])->first()->id);
            }
            // and then sync the person in charge to the proposal also sync the proposal to the account.
            $proposal->personInCharges()->sync($personInCharge);
            $pivotValues = [];
            $accountIds = array_merge($personInCharge, [$initiator->id]);
            foreach ($accountIds as $account) {
                if ($account !== $initiator->id) {
                    $pivotValues[$account] = [
                        'status' => 'executor from original initiator',
                    ];
                } else {
                    $pivotValues[$account] = [
                        'status' => 'original initiator'
                    ];
                }
            }
            $proposal->users()->sync($pivotValues);
        }

        // get existing approvals
        $existingApprovals = $proposal->approvals->sortBy('created_at')->values();
        // if the latest status are revision, then store proposal submission approvals (menunggu persetujuan) again.
        if ($existingApprovals->last()->status === 'Revisi') {
            // Latest Status: Menunggu Persetujuan
            $firstApproval = ProposalSubmissionApproval::create([
                'created_by' => $initiator->email,
            ]);
            $firstApproval->proposalSubmission()->associate($proposal->id);
            $firstApproval->save();
            event(new SubmitAfterRevisionEvent($proposal)); // send email notification after revision

            // create notification after update proposal
            $initiator = User::where('email', $proposal->created_by)->first();
            $notification = Notification::create([
                'type' => 'Usulan Telah Direvisi',
                'title' => '<b>Usulan Telah Direvisi</b>',
                'body' => "Usulan <b></b>$proposal->cooperation_name</b> dengan ID Pengajuan <b>$proposal->code</b> telah direvisi. Segera periksa dan tindaklanjuti usulan.",
                'created_by' => $initiator->email,
            ]);
            $approvers = User::whereHas('roles', function ($query) {
                $query->where('name', 'approver');
            })->get()->all();
            foreach ($approvers as $approver) {
                $notification->users()->attach([$approver->id], ['created_by' => $initiator->email]); // send notif to approver
                $notification->save();
            }
        }

        // get existing document, if data type is file then re-create the document
        if ($dto->documents) {
            $existingDocument = $proposal->listOfDocuments->where('type', 'cooperative document')
                ->whereNull('deleted_at')
                ->first();
            $existingDocument->delete();
            //  store the document
            $newDocument = ProposalSubmissionDocument::create([
                'name' => $dto->documents['name'],
                'mime_type' => $dto->documents['mime_type'],
                'size' => $dto->documents['size'],
                'url' => $dto->documents['url'],
                'type' => 'cooperative document',
                'created_by' => $initiator->email,

            ]);
            $newDocument->proposalSubmission()->associate($proposal->id);
            $newDocument->save();
        }

        if ($dto->draft_contract) {
            $existingDraftContract = $proposal->listOfDocuments->where('type', 'cooperative draft contract')
                ->whereNull('deleted_at')
                ->first();
            if ($existingDraftContract) {
                $existingDraftContract->delete();
            }
            $newDraftContract = ProposalSubmissionDocument::create([
                'name' => $dto->draft_contract['name'],
                'mime_type' => $dto->draft_contract['mime_type'],
                'size' => $dto->draft_contract['size'],
                'url' => $dto->draft_contract['url'],
                'type' => 'cooperative draft contract',
                'created_by' => $initiator->email,

            ]);
            $newDraftContract->proposalSubmission()->associate($proposal->id);
            $newDraftContract->save();
        }

        if ($dto->attachments) {
            // delete existing attachment
            $existingAttachment = $proposal->listOfDocuments->where('type', 'cooperative attachment')->all();
            if ($existingAttachment) {
                foreach ($existingAttachment as $attachment) {
                    $attachment->delete();
                }
            }

            // then re-create
            foreach ($dto->attachments as $attachment) {
                $newAttachment = ProposalSubmissionDocument::create([
                    'name' => $attachment['name'],
                    'mime_type' => $attachment['mime_type'],
                    'size' => $attachment['size'],
                    'url' => $attachment['url'],
                    'type' => 'cooperative attachment',
                    'created_by' => $initiator->email,

                ]);
                $newAttachment->proposalSubmission()->associate($proposal->id);
                $newAttachment->save();
            }
        }
        // finally, return updated proposal
        return $proposal;
    }

    public function insertProposalByApprover(SubmitProposalDTO $dto): ProposalSubmission
    {
        $initiator = auth()->guard('web')->user();
        // store proposal submission first
        $newProposal =  ProposalSubmission::create([
            "code" => $this->util->generateUniqueCode(),
            "cooperation_area" => $dto->cooperation_area,
            "cooperation_activity" => $dto->cooperation_activity,
            "submission_response_deadline" => $dto->submission_response_deadline,
            "cooperation_name" => $dto->cooperation_name,
            "cooperation_scope" => $dto->cooperation_scope,
            "cooperation_period_in_numeric" => $dto->cooperation_period_in_numeric,
            "cooperation_period_in_text" => $dto->cooperation_period_in_text,
            "funding_type" => $dto->funding_type,
            "cooperation_value" => $dto->cooperation_value,
            "contract_type" => $dto->contract_type,
            "created_by" => $initiator->email,
        ]);
        // first store for the initiator,
        $newProposal->users()->attach(
            $initiator->id,
            [
                'status' => 'original initiator'
            ]
        );
        // store proposal submission person in charge (if any)
        if ($dto->partners) {
            foreach ($dto->partners as $partner) {
                // get person in charge
                $personInCharge = User::where('app_id', $partner['pic_id'])->first();
                $newProposal->personInCharges()->attach($personInCharge->id);
                $newProposal->users()->attach(
                    $personInCharge->id,
                    [
                        'status' => 'executor from original initiator'
                    ]
                ); // then share for the person in charge
            }
        }
        // then store proposal submission approvals
        $firstApproval = ProposalSubmissionApproval::create([
            'approver_email' => $initiator->email,
            'status' => 'Disetujui',
            'notes' => 'Disetujui langsung oleh approver',
            'created_by' => $initiator->email,
        ]);
        $firstApproval->proposalSubmission()->associate($newProposal->id);
        $firstApproval->save();

        //also store the documents
        $newDocument = ProposalSubmissionDocument::create([
            'name' => $dto->documents['name'],
            'mime_type' => $dto->documents['mime_type'],
            'size' => $dto->documents['size'],
            'url' => $dto->documents['url'],
            'type' => 'cooperative document',
            'created_by' => $initiator->email,

        ]);
        $newDocument->proposalSubmission()->associate($newProposal->id);
        $newDocument->save();

        if ($dto->draft_contract) {
            $newDraftContract = ProposalSubmissionDocument::create([
                'name' => $dto->draft_contract['name'],
                'mime_type' => $dto->draft_contract['mime_type'],
                'size' => $dto->draft_contract['size'],
                'url' => $dto->draft_contract['url'],
                'type' => 'cooperative draft contract',
                'created_by' => $initiator->email,

            ]);
            $newDraftContract->proposalSubmission()->associate($newProposal->id);
            $newDraftContract->save();
        }

        if ($dto->attachments) {
            foreach ($dto->attachments as $attachment) {
                $newAttachment = ProposalSubmissionDocument::create([
                    'name' => $attachment['name'],
                    'mime_type' => $attachment['mime_type'],
                    'size' => $attachment['size'],
                    'url' => $attachment['url'],
                    'type' => 'cooperative attachment',
                    'created_by' => $initiator->email,

                ]);
                $newAttachment->proposalSubmission()->associate($newProposal->id);
                $newAttachment->save();
            }
        }

        // create notification
        $notification = Notification::create([
            'type' => 'Usulan Baru',
            'title' => '<b>Usulan Baru</b>',
            'body' => "<b>Usulan baru diajukan</b> oleh $initiator->name dengan perihal kerja sama <b>$newProposal->cooperation_name</b> dengan ID Pengajuan <b>$newProposal->code</b>.",
            'created_by' => $initiator->email,
        ]);
        $notification->users()->attach([$initiator->id], ['created_by' => $initiator->email]); // send notif to myself
        $notification->save();

        // sync status with proposal
        $newProposal->update(['latest_status' => $firstApproval->status, 'updated_by' => $initiator->email]);
        // finally, return the new proposal
        return $newProposal;
    }

    public function updateProposalByApprover(SubmitProposalDTO $dto): ProposalSubmission
    {
        $initiator = auth()->guard('web')->user();
        $proposal = ProposalSubmission::where('app_id', $dto->app_id)->first();
        $proposal->update([
            'cooperation_area' => $dto->cooperation_area,
            'cooperation_activity' => $dto->cooperation_activity,
            'submission_response_deadline' => $dto->submission_response_deadline,
            'cooperation_name' => $dto->cooperation_name,
            'cooperation_scope' => $dto->cooperation_scope,
            'cooperation_period_in_numeric' => $dto->cooperation_period_in_numeric,
            'cooperation_period_in_text' => $dto->cooperation_period_in_text,
            'funding_type' => $dto->funding_type,
            'cooperation_value' => $dto->cooperation_value,
            'contract_type' => $dto->contract_type,
            'updated_by' => $initiator->email,
        ]);

        if ($dto->partners) {
            $personInCharge = [];
            foreach ($dto->partners as $partner) {
                array_push($personInCharge, User::where('app_id', $partner['pic_id'])->first()->id);
            }
            // and then sync the person in charge to the proposal also sync the proposal to the account.
            $proposal->personInCharges()->sync($personInCharge);
            $pivotValues = [];
            $accountIds = array_merge($personInCharge, [$initiator->id]);
            foreach ($accountIds as $account) {
                if ($account !== $initiator->id) {
                    $pivotValues[$account] = [
                        'status' => 'executor from original initiator',
                    ];
                } else {
                    $pivotValues[$account] = [
                        'status' => 'original initiator'
                    ];
                }
            }
            $proposal->users()->sync($pivotValues);
        }

        // get existing document, if data type is file then re-create the document
        if ($dto->documents) {
            $existingDocument = $proposal->listOfDocuments->where('type', 'cooperative document')
                ->whereNull('deleted_at')
                ->first();
            $existingDocument->delete();
            //  store the document
            $newDocument = ProposalSubmissionDocument::create([
                'name' => $dto->documents['name'],
                'mime_type' => $dto->documents['mime_type'],
                'size' => $dto->documents['size'],
                'url' => $dto->documents['url'],
                'type' => 'cooperative document',
                'created_by' => $initiator->email,

            ]);
            $newDocument->proposalSubmission()->associate($proposal->id);
            $newDocument->save();
        }

        if ($dto->draft_contract) {
            $existingDraftContract = $proposal->listOfDocuments->where('type', 'cooperative draft contract')
                ->whereNull('deleted_at')
                ->first();
            if ($existingDraftContract) {
                $existingDraftContract->delete();
            }
            $newDraftContract = ProposalSubmissionDocument::create([
                'name' => $dto->draft_contract['name'],
                'mime_type' => $dto->draft_contract['mime_type'],
                'size' => $dto->draft_contract['size'],
                'url' => $dto->draft_contract['url'],
                'type' => 'cooperative draft contract',
                'created_by' => $initiator->email,

            ]);
            $newDraftContract->proposalSubmission()->associate($proposal->id);
            $newDraftContract->save();
        }

        if ($dto->attachments) {
            // delete existing attachment
            $existingAttachment = $proposal->listOfDocuments->where('type', 'cooperative attachment')->all();
            if ($existingAttachment) {
                foreach ($existingAttachment as $attachment) {
                    $attachment->delete();
                }
            }

            // then re-create
            foreach ($dto->attachments as $attachment) {
                $newAttachment = ProposalSubmissionDocument::create([
                    'name' => $attachment['name'],
                    'mime_type' => $attachment['mime_type'],
                    'size' => $attachment['size'],
                    'url' => $attachment['url'],
                    'type' => 'cooperative attachment',
                    'created_by' => $initiator->email,

                ]);
                $newAttachment->proposalSubmission()->associate($proposal->id);
                $newAttachment->save();
            }
        }
        // finally, return updated proposal
        return $proposal;
    }

    public function insertProposalByPartner(SubmitProposalDTO $dto): ProposalSubmission
    {
        $initiator = auth()->guard('web')->user(); // the partner itself
        // store proposal submission first
        $newProposal =  ProposalSubmission::create([
            "code" => $this->util->generateUniqueCode(),
            "cooperation_area" => $dto->cooperation_area,
            "cooperation_activity" => $dto->cooperation_activity,
            "submission_response_deadline" => $dto->submission_response_deadline,
            "cooperation_name" => $dto->cooperation_name,
            "cooperation_scope" => $dto->cooperation_scope,
            "cooperation_period_in_numeric" => $dto->cooperation_period_in_numeric,
            "cooperation_period_in_text" => $dto->cooperation_period_in_text,
            "funding_type" => $dto->funding_type,
            "cooperation_value" => $dto->cooperation_value,
            "contract_type" => $dto->contract_type,
            "created_by" => $initiator->email,
        ]);
        // first store for the initiator,
        $newProposal->users()->attach(
            $initiator->id,
            [
                'status' => 'original initiator',
                'created_by' => $initiator->email,
            ]
        );
        // store proposal submission person in charge (the partner itself)
        $newProposal->personInCharges()->attach($initiator->id);

        // then store proposal submission approvals
        $approver_email = User::whereHas('roles', function ($query) {
            $query->where('name', 'approver');
        })->get();

        // store the first approval
        $firstApproval = ProposalSubmissionApproval::create([
            'created_by' => $initiator->email,
        ]);
        $firstApproval->proposalSubmission()->associate($newProposal->id);

        $allUsersIDs = [];
        $approver_email->each(function ($approver) use (&$allUsersIDs) {
            $allUsersIDs[] = $approver->id;
        });

        // also store the documents
        $newDocument = ProposalSubmissionDocument::create([
            'name' => $dto->documents['name'],
            'mime_type' => $dto->documents['mime_type'],
            'size' => $dto->documents['size'],
            'url' => $dto->documents['url'],
            'type' => 'cooperative document',
            'created_by' => $initiator->email,

        ]);
        $newDocument->proposalSubmission()->associate($newProposal->id);
        $newDocument->save();

        if ($dto->draft_contract) {
            $newDraftContract = ProposalSubmissionDocument::create([
                'name' => $dto->draft_contract['name'],
                'mime_type' => $dto->draft_contract['mime_type'],
                'size' => $dto->draft_contract['size'],
                'url' => $dto->draft_contract['url'],
                'type' => 'cooperative draft contract',
                'created_by' => $initiator->email,

            ]);
            $newDraftContract->proposalSubmission()->associate($newProposal->id);
            $newDraftContract->save();
        }

        if ($dto->attachments) {
            foreach ($dto->attachments as $attachment) {
                $newAttachment = ProposalSubmissionDocument::create([
                    'name' => $attachment['name'],
                    'mime_type' => $attachment['mime_type'],
                    'size' => $attachment['size'],
                    'url' => $attachment['url'],
                    'type' => 'cooperative attachment',
                    'created_by' => $initiator->email,

                ]);
                $newAttachment->proposalSubmission()->associate($newProposal->id);
                $newAttachment->save();
            }
        }

        $firstApproval->save();

        // create notification for initiator and all approver
        $notification = Notification::create([
            'type' => 'Usulan Baru',
            'title' => '<b>Usulan Baru</b>',
            'body' => "<b>Usulan baru diajukan</b> oleh $initiator->name dengan perihal kerja sama <b>$newProposal->cooperation_name</b> dengan ID Pengajuan <b>$newProposal->code</b>.",
            'created_by' => $initiator->email,
        ]);
        array_push($allUsersIDs, $initiator->id);
        $notification->users()->attach($allUsersIDs, ['created_by' => $initiator->email]); // send notif to initiator and approver
        $notification->save();

        // finally, return the new proposal
        return $newProposal;
    }

    public function updateProposalByPartner(SubmitProposalDTO $dto): ProposalSubmission
    {
        $initiator = auth()->guard('web')->user(); // the partner itself
        // get the proposal submission first
        $proposal = ProposalSubmission::where('app_id', $dto->app_id)->first();
        $proposal->update([
            'cooperation_area' => $dto->cooperation_area,
            'cooperation_activity' => $dto->cooperation_activity,
            'submission_response_deadline' => $dto->submission_response_deadline,
            'cooperation_name' => $dto->cooperation_name,
            'cooperation_scope' => $dto->cooperation_scope,
            'cooperation_period_in_numeric' => $dto->cooperation_period_in_numeric,
            'cooperation_period_in_text' => $dto->cooperation_period_in_text,
            'funding_type' => $dto->funding_type,
            'cooperation_value' => $dto->cooperation_value,
            'contract_type' => $dto->contract_type,
            'latest_status' => 'Menunggu Persetujuan',
            'updated_by' => $initiator->email,
        ]);
        // get existing approvals
        $existingApprovals = $proposal->approvals->sortBy('created_at')->values();

        // if the latest status are revision, then store proposal submission approvals (menunggu persetujuan) again.
        if ($existingApprovals->last()->status === 'Revisi') {
            // Latest Status: Menunggu Persetujuan
            $firstApproval = ProposalSubmissionApproval::create([
                'created_by' => $initiator->email,
            ]);
            $firstApproval->proposalSubmission()->associate($proposal->id);
            $firstApproval->save();
            event(new SubmitAfterRevisionEvent($proposal));

            // create notification after update proposal
            $initiator = User::where('email', $proposal->created_by)->first();
            $notification = Notification::create([
                'type' => 'Usulan Telah Direvisi',
                'title' => '<b>Usulan Telah Direvisi</b>',
                'body' => "Usulan <b></b>$proposal->cooperation_name</b> dengan ID Pengajuan <b>$proposal->code</b> telah direvisi. Segera periksa dan tindaklanjuti usulan.",
                'created_by' => $initiator->email,
            ]);
            $approvers = User::whereHas('roles', function ($query) {
                $query->where('name', 'approver');
            })->get()->all();
            foreach ($approvers as $approver) {
                $notification->users()->attach([$approver->id], ['created_by' => $initiator->email]); // send notif to approver
                $notification->save();
            }
        }

        // get existing document, if data type is file then re-create the document
        if ($dto->documents) {
            $existingDocument = $proposal->listOfDocuments->where('type', 'cooperative document')
                ->whereNull('deleted_at')
                ->first();
            $existingDocument->delete();
            //  store the document
            $newDocument = ProposalSubmissionDocument::create([
                'name' => $dto->documents['name'],
                'mime_type' => $dto->documents['mime_type'],
                'size' => $dto->documents['size'],
                'url' => $dto->documents['url'],
                'type' => 'cooperative document',
                'created_by' => $initiator->email,

            ]);
            $newDocument->proposalSubmission()->associate($proposal->id);
            $newDocument->save();
        }

        if ($dto->draft_contract) {
            $existingDraftContract = $proposal->listOfDocuments->where('type', 'cooperative draft contract')
                ->whereNull('deleted_at')
                ->first();
            if ($existingDraftContract) {
                $existingDraftContract->delete();
            }
            $newDraftContract = ProposalSubmissionDocument::create([
                'name' => $dto->draft_contract['name'],
                'mime_type' => $dto->draft_contract['mime_type'],
                'size' => $dto->draft_contract['size'],
                'url' => $dto->draft_contract['url'],
                'type' => 'cooperative draft contract',
                'created_by' => $initiator->email,

            ]);
            $newDraftContract->proposalSubmission()->associate($proposal->id);
            $newDraftContract->save();
        }

        if ($dto->attachments) {
            // delete existing attachment
            $existingAttachment = $proposal->listOfDocuments->where('type', 'cooperative attachment')->all();
            if ($existingAttachment) {
                foreach ($existingAttachment as $attachment) {
                    $attachment->delete();
                }
            }

            // then re-create
            foreach ($dto->attachments as $attachment) {
                $newAttachment = ProposalSubmissionDocument::create([
                    'name' => $attachment['name'],
                    'mime_type' => $attachment['mime_type'],
                    'size' => $attachment['size'],
                    'url' => $attachment['url'],
                    'type' => 'cooperative attachment',
                    'created_by' => $initiator->email,

                ]);
                $newAttachment->proposalSubmission()->associate($proposal->id);
                $newAttachment->save();
            }
        }
        // finally, return updated proposal
        return $proposal;
    }

    // from iniator only
    public function getAllProposalFromInitiator(Request $request): array
    {
        return ProposalSubmission::with([
            'users:id,app_id,partner_id,name,email,occupation,phone_number',
            'personInCharges',
            'listOfDocuments',
            'approvals:id,app_id,status,notes,created_at,proposal_submission_id'
        ])
            ->whereHas('users', function ($query) {
                $query->where('users.id', auth()->guard('web')->user()->id);
            })
            ->when($request, function ($query) use ($request) {
                if ($request->tab === 'pengajuan') {
                    if ($request->search) {
                        $query->where('cooperation_name', 'ILIKE', '%' . $request->search . '%');
                    }
                    if ($request->filter && $request->filter !== 'Semua Status') {
                        $query->where('latest_status', $request->filter);
                    }
                }
            })
            ->withTrashed()
            ->select(
                'id',
                'app_id',
                'code',
                'created_at',
                'cooperation_name',
                'cooperation_area',
                'cooperation_activity',
                'submission_response_deadline',
                'latest_status',
                'created_by'
            )
            ->orderBy('created_at', 'desc')
            ->get()
            ->all();
    }

    // from supervisor, approver, and admin only
    public function getAllProposalExceptInitiator(Request $request): array
    {
        return ProposalSubmission::with([
            'users:id,app_id,partner_id,name,email,occupation,phone_number',
            'personInCharges',
            'listOfDocuments',
            'approvals:id,app_id,status,notes,created_at,proposal_submission_id'
        ])
            ->withTrashed()
            ->when($request, function ($query) use ($request) {
                if ($request->tab === 'pengajuan') {
                    if ($request->search) {
                        $query->where('cooperation_name', 'ILIKE', '%' . $request->search . '%');
                    }
                    if ($request->filter && $request->filter !== 'Semua Status') {
                        $query->where('latest_status', $request->filter);
                    }
                }
            })
            ->select(
                'id',
                'app_id',
                'code',
                'created_at',
                'cooperation_name',
                'cooperation_area',
                'cooperation_activity',
                'submission_response_deadline',
                'latest_status',
                'created_by'
            )
            ->orderBy('created_at', 'desc')
            ->get()
            ->all();
    }

    public function getProposalSubmissionByID(string $app_id)
    {
        $initiatorId = auth()->guard('web')->user()->id;
        return ProposalSubmission::with([
            'users:id,app_id,partner_id,name,email,occupation,phone_number',
            'users.partner:id,name',
            'approvals:id,app_id,approver_email,status,notes,created_at,proposal_submission_id',
            'listOfDocuments:id,app_id,name,mime_type,size,url,type,created_at,proposal_submission_id',
        ])
            ->whereHas('users', function ($query) use ($initiatorId) {
                $query->where('users.id', $initiatorId);
            })
            ->where('app_id', $app_id)
            ->withTrashed()
            ->select(
                'id',
                'app_id',
                'code',
                'created_at',
                'latest_status',
                'cooperation_area',
                'cooperation_activity',
                'submission_response_deadline',
                'cooperation_name',
                'cooperation_scope',
                'cooperation_period_in_numeric',
                'cooperation_period_in_text',
                'funding_type',
                'cooperation_value',
                'contract_type',
                'deleted_at',
            )
            ->first();
    }

    public function getProposalSubmissionByIdForApprover(string $app_id)
    {
        return ProposalSubmission::with([
            'users:id,app_id,partner_id,name,email,occupation,phone_number',
            'users.partner:id,name',
            'approvals:id,app_id,approver_email,status,notes,created_at,proposal_submission_id',
            'listOfDocuments:id,app_id,name,mime_type,size,url,type,created_at,proposal_submission_id',
        ])
            ->where('app_id', $app_id)
            ->withTrashed()
            ->select(
                'id',
                'app_id',
                'code',
                'created_at',
                'latest_status',
                'cooperation_area',
                'cooperation_activity',
                'submission_response_deadline',
                'cooperation_name',
                'cooperation_scope',
                'cooperation_period_in_numeric',
                'cooperation_period_in_text',
                'funding_type',
                'cooperation_value',
                'contract_type',
                'deleted_at'
            )
            ->first();
    }

    public function cancelProposal(string $app_id): ProposalSubmission
    {
        $proposal_submission_id = ProposalSubmission::whereCuid($app_id)->first();
        $proposal = ProposalSubmission::with('users.partner')->find($proposal_submission_id->id);
        $initiator = auth()->guard('web')->user();

        // create approval log
        $approval = ProposalSubmissionApproval::create([
            'approver_email' => $initiator->email,
            'status' => 'Dibatalkan',
            'notes' => 'Pengajuan dibatalkan oleh ' . $initiator->name,
            'approver_id' => $initiator->id,
            'created_by' => $initiator->email,
        ]);
        $approval->proposalSubmission()->associate($proposal->id);
        $approval->save();

        // always sync status with proposal
        $proposal->update(['latest_status' => $approval->status, 'updated_by' => $initiator->email]);

        // create notification
        $notification = Notification::create([
            'type' => 'Usulan Dibatalkan Pengaju',
            'title' => '<b>Usulan Dibatalkan Pengaju</b>',
            'body' => "Usulan <b></b>$proposal->cooperation_name</b> dengan ID Pengajuan <b>$proposal->code</b> dibatalkan oleh <b>$initiator->name</b>.",
            'created_by' => $initiator->email,
        ]);
        $approver = User::where('email', $approval->approver_email)->first();
        $notification->users()->attach([$initiator->id, $approver->id], ['created_by' => $initiator->email]); // send notif to initiator and approver
        $notification->save();

        $proposal->delete();
        return $proposal;
    }

    public function reviewProposal(ReviewProposalDTO $dto): ProposalSubmission
    {
        $proposal_submission_id = ProposalSubmission::whereCuid($dto->proposal_submission_id)->first();
        $proposal = ProposalSubmission::with('users.partner')->find($proposal_submission_id->id);
        $approver = auth()->guard('web')->user();

        // create approval log
        $approval = ProposalSubmissionApproval::create([
            'approver_email' => $approver->email,
            'status' => $dto->status,
            'notes' => $dto->notes,
            'created_by' => $approver->email,
            'approver_id' => $approver->id,
        ]);
        $approval->proposalSubmission()->associate($proposal->id);
        $approval->save();

        // always sync status with proposal
        $proposal->latest_status = $approval->status;
        $proposal->updated_by = $approver->email;
        $proposal->save();

        $initiator = User::where('email', $proposal->created_by)->first();
        // create notification for revision
        if ($proposal->latest_status === 'Revisi') {
            $notification = Notification::create([
                'type' => 'Permintaan Revisi Usulan',
                'title' => '<b>Permintaan Revisi Usulan</b>',
                'body' => "Usulan <b></b>$proposal->cooperation_name</b> dengan ID Pengajuan <b>$proposal->code</b> perlu Anda revisi. Segera periksa dan lakukan revisi usulan.",
                'created_by' => $approver->email,
            ]);
            $notification->users()->attach([$initiator->id], ['created_by' => $approver->email]); // send notif to initiator
            $notification->save();
        }

        // create notification for accepted proposal
        if ($proposal->latest_status === 'Disetujui') {
            $notification = Notification::create([
                'type' => 'Usulan Disetujui',
                'title' => '<b>Usulan Disetujui</b>',
                'body' => "Selamat! Usulan <b>$proposal->cooperation_name</b> dengan ID Pengajuan <b>$proposal->code</b> telah Disetujui. Lanjutkan usulan ke tahap kontrak kerjasama",
                'created_by' => $approver->email,
            ]);
            $notification->users()->attach([$initiator->id], ['created_by' => $approver->email]); // send notif to initiator
            $notification->save();
        }

        // create notification for rejected proposal
        if ($proposal->latest_status === 'Ditolak') {
            $notification = Notification::create([
                'type' => 'Usulan Ditolak',
                'title' => '<b>Usulan Ditolak</b>',
                'body' => "Usulan <b>$proposal->cooperation_name</b> dengan ID Pengajuan <b>$proposal->code Ditolak</b>.Lihat usulan untuk cek catatan penolakan.",
                'created_by' => $approver->email,
            ]);
            $notification->users()->attach([$initiator->id], ['created_by' => $approver->email]); // send notif to initiator
            $notification->save();
        }

        return $proposal;
    }

    public function getApprovedProposal(string $app_id): ProposalSubmission
    {
        return ProposalSubmission::with([
            'users:id,app_id,partner_id,name,occupation,phone_number,email',
            'users.partner:id,name',
            'listOfDocuments:id,app_id,name,mime_type,size,url,type,created_at,proposal_submission_id',
        ])
            ->where('app_id', $app_id)
            ->select(
                'id',
                'app_id',
                'code',
                'cooperation_name',
                'cooperation_area',
                'cooperation_activity',
                'submission_response_deadline',
                'cooperation_scope',
                'cooperation_period_in_numeric',
                'cooperation_period_in_text',
                'contract_type',
                'funding_type',
                'cooperation_value',
                'created_at',
                'latest_status',
            )
            ->first();
    }

    // from iniator only
    public function getAllProposalFromInitiatorForDashboard(Request $request): array
    {
        return ProposalSubmission::with([
            'users:id,app_id,partner_id,name,email,occupation,phone_number',
            'personInCharges',
            'listOfDocuments',
            'approvals:id,app_id,status,notes,created_at,proposal_submission_id'
        ])
            ->whereHas('users', function ($query) {
                $query->where('users.id', auth()->guard('web')->user()->id);
            })
            ->when($request->search, function ($query) use ($request) {
                $query->where('cooperation_name', 'ILIKE', '%' . $request->search . '%');
            })
            ->withTrashed()
            ->select(
                'id',
                'app_id',
                'code',
                'created_at',
                'cooperation_name',
                'cooperation_area',
                'cooperation_activity',
                'submission_response_deadline',
                'latest_status',
                'created_by'
            )
            ->orderBy('created_at', 'desc')
            ->limit(3)
            ->get()
            ->all();
    }

    // from supervisor, approver, and admin only
    public function getAllProposalExceptInitiatorForDashboard(Request $request): array
    {
        return ProposalSubmission::with([
            'users:id,app_id,partner_id,name,email,occupation,phone_number',
            'personInCharges',
            'listOfDocuments',
            'cooperativeContract',
            'approvals:id,app_id,status,notes,created_at,proposal_submission_id'
        ])
            ->when($request, function ($query) use ($request) {
                $query->where('cooperation_name', 'ILIKE', '%' . $request->search . '%');
            })
            ->withTrashed()
            ->select(
                'id',
                'app_id',
                'code',
                'created_at',
                'cooperation_name',
                'cooperation_area',
                'cooperation_activity',
                'submission_response_deadline',
                'latest_status',
                'created_by'
            )
            ->orderBy('created_at', 'desc')
            ->limit(3)
            ->get()
            ->all();
    }
}
