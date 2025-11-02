<?php

namespace App\Services;

use App\DTO\Response\DetailApprovedProposalDTO;
use App\Repository\ProposalSubmissionRepository;

class CooperativeContractService
{
    /**
     * Create a new class instance.
     */
    public function __construct(private readonly ProposalSubmissionRepository $proposalSubmissionRepository) {}

    public function getApprovedProposal(string $app_id): DetailApprovedProposalDTO
    {
        $approvedProposal = $this->proposalSubmissionRepository->getApprovedProposal($app_id);
        return DetailApprovedProposalDTO::fromModel($approvedProposal);
    }
}
