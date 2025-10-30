<?php

namespace App\Repository;

use App\DTO\Request\SubmitProposalDTO;
use App\Models\ProposalSubmission;
use App\Models\ProposalSubmissionApproval;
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
        $newProposal->user()->associate(auth()->guard('web')->user()->id);
        $newProposal->save();

        // then store proposal submission approvals
        $firstApproval = ProposalSubmissionApproval::create([
            'approver_email' => 'venturralevel@gmail.com',
        ]);
        $firstApproval->proposalSubmission()->associate($newProposal->id);
        $firstApproval->save();

        return $newProposal;
    }

    // from iniator only
    public function getAllProposalFromInitiator(): array
    {
        return ProposalSubmission::with(['user' => function ($query) {
            $query->select('id', 'app_id', 'partner_id');
        }])
            ->whereHas('user', function ($query) {
                $query->where('id', auth()->guard('web')->user()->id);
            })
            ->select(
                'app_id',
                'user_id',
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
}
