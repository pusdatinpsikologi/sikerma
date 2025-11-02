<?php

namespace App\Services;

use App\DTO\Request\ReviewProposalDTO;
use App\DTO\Request\SubmitProposalDTO;
use App\DTO\Response\DetailProposalSubmissionDTO;
use App\DTO\Response\ListProposalSubmissionDTO;
use App\DTO\Response\SingleProposalSubmissionDTO;
use App\Repository\ProposalSubmissionRepository;

class ProposalSubmissionService
{

    public function __construct(
        private readonly ProposalSubmissionRepository $proposalSubmissionRepository,
        private readonly UtilService $util
    ) {}

    public function submit(SubmitProposalDTO $dto): SingleProposalSubmissionDTO
    {
        $newProposal = $this->proposalSubmissionRepository->insertProposal($dto);
        return SingleProposalSubmissionDTO::fromModel($newProposal);
    }

    public function getAllProposalFromInitiator(): array
    {
        $allProposal = $this->proposalSubmissionRepository->getAllProposalFromInitiator();
        return ListProposalSubmissionDTO::fromCollection($allProposal);
    }

    public function getAllProposalExceptInitiator(): array
    {
        $allProposal = $this->proposalSubmissionRepository->getAllProposalExceptInitiator();
        return ListProposalSubmissionDTO::fromCollection($allProposal);
    }

    public function getProposalSubmissionByID(string $app_id): DetailProposalSubmissionDTO
    {
        $proposal = $this->proposalSubmissionRepository->getProposalSubmissionByID($app_id);
        return DetailProposalSubmissionDTO::fromModel($proposal);
    }

    public function getProposalSubmissionByIdForApprover(string $app_id): DetailProposalSubmissionDTO
    {
        $proposal = $this->proposalSubmissionRepository->getProposalSubmissionByIdForApprover($app_id);
        return DetailProposalSubmissionDTO::fromModel($proposal);
    }

    public function review(ReviewProposalDTO $dto): DetailProposalSubmissionDTO
    {
        $proposal = $this->proposalSubmissionRepository->reviewProposal($dto);
        return DetailProposalSubmissionDTO::fromModel($proposal);
    }
}
