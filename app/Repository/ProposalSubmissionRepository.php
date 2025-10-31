<?php

namespace App\Repository;

use App\DTO\Request\SubmitProposalDTO;
use App\Models\ProposalSubmission;
use App\Models\ProposalSubmissionApproval;
use App\Models\User;
use App\Services\UtilService;

class ProposalSubmissionRepository
{
    public function __construct(private readonly UtilService $util) {}

    public function insertProposal(SubmitProposalDTO $dto): ProposalSubmission
    {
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
            "documents" => $dto->documents,
            "draft_contract" => $dto->draft_contract,
            "contract_type" => $dto->contract_type,
            "attachments" => $dto->attachments,
            "created_by" => auth()->guard('web')->user()->email,
        ]);
        // first store for the initiator,
        $newProposal->users()->attach(
            auth()->guard('web')->user()->id,
            [
                'status' => 'original initiator'
            ]
        );

        // get person in charge
        $personInCharge = User::where('app_id', $dto->partner_id)->first();

        // store proposal submission person in charge (if any)
        if ($dto->partner_id) {
            $newProposal->personInCharges()->attach($personInCharge->id);
            $newProposal->users()->attach(
                $personInCharge->id,
                [
                    'status' => 'executor from original initiator'
                ]
            ); // then share for the person in charge
        }

        // then store proposal submission approvals
        $firstApproval = ProposalSubmissionApproval::create([
            'approver_email' => 'venturralevel@gmail.com',
        ]);
        $firstApproval->proposalSubmission()->associate($newProposal->id);
        $firstApproval->save();

        // finally, return the new proposal
        return $newProposal;
    }

    // from iniator only
    public function getAllProposalFromInitiator(): array
    {
        return ProposalSubmission::with(['users' => function ($query) {
            $query->select('users.id', 'users.app_id', 'users.partner_id', 'users.name', 'users.email', 'users.occupation', 'users.phone_number');
        }])
            ->whereHas('users', function ($query) {
                $query->where('users.id', auth()->guard('web')->user()->id);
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
            )
            ->get()
            ->all();
    }

    public function getProposalSubmissionByID(string $app_id)
    {
        return ProposalSubmission::with(
            ['user' => function ($query) {
                $query->select('id', 'app_id', 'partner_id', 'name', 'email', 'occupation', 'phone_number');
            }],
            ['approvals' => function ($query) {
                $query->select('id', 'approver_email', 'status', 'notes', 'created_at');
            }]
        )
            ->whereHas('user', function ($query) {
                $query->where('id', auth()->guard('web')->user()->id);
            })
            ->where('app_id', $app_id)
            ->select(
                'id',
                'app_id',
                'user_id',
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
                'documents',
                'draft_contract',
                'contract_type',
                'attachments',
            )
            ->first();
    }
}
