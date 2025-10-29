<?php

namespace App\Services;

use App\DTO\Request\SubmitProposalDTO;
use App\DTO\Response\ListProposalSubmission;
use App\Repository\ProposalSubmissionRepository;

class ProposalSubmissionService
{

    public function __construct(
        private readonly ProposalSubmissionRepository $proposalSubmissionRepository,
        private readonly UtilService $util
    ) {}

    public function submit(SubmitProposalDTO $dto): ListProposalSubmission
    {
        $newProposal = $this->proposalSubmissionRepository->insertProposal($dto);
        return ListProposalSubmission::fromModel($newProposal);
    }
}
