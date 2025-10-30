<?php

namespace App\Services;

use App\DTO\Request\SubmitProposalDTO;
use App\DTO\Response\ListProposalSubmissionDTO;
use App\DTO\Response\SingleProposalSubmission;
use App\Repository\ProposalSubmissionRepository;

class ProposalSubmissionService
{

    public function __construct(
        private readonly ProposalSubmissionRepository $proposalSubmissionRepository,
        private readonly UtilService $util
    ) {}

    public function submit(SubmitProposalDTO $dto): SingleProposalSubmission
    {
        $newProposal = $this->proposalSubmissionRepository->insertProposal($dto);
        return SingleProposalSubmission::fromModel($newProposal);
    }

    public function getAllProposalFromInitiator(): array
    {
        $allProposal = $this->proposalSubmissionRepository->getAllProposalFromInitiator();
        return ListProposalSubmissionDTO::fromCollection($allProposal);
    }
}
