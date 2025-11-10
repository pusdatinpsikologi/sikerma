<?php

namespace App\Services;

use App\DTO\Request\CreateCooperativeContractDTO;
use App\DTO\Request\FinalizeContractDocumentDTO;
use App\DTO\Request\ReviewContractDocumentDTO;
use App\DTO\Response\CooperativeContractReviewDTO;
use App\DTO\Response\DetailApprovedProposalDTO;
use App\DTO\Response\FinalContractDTO;
use App\DTO\Response\FinalizedContractDTO;
use App\DTO\Response\ListCooperativeContractDTO;
use App\DTO\Response\ListProposalSubmissionDTO;
use App\DTO\Response\SingleCooperativeContractDTO;
use App\DTO\Response\SingleFinalContractDTO;
use App\Repository\CooperativeContractRepository;
use App\Repository\ProposalSubmissionRepository;

class CooperativeContractService
{
    /**
     * Create a new class instance.
     */
    public function __construct(
        private readonly ProposalSubmissionService $proposalSubmissionService,
        private readonly CooperativeContractRepository $cooperativeContractRepository
    ) {}

    public function getApprovedProposal(string $app_id): DetailApprovedProposalDTO
    {
        $approvedProposal = $this->proposalSubmissionService->getApprovedProposal($app_id);
        return DetailApprovedProposalDTO::fromModel($approvedProposal);
    }

    public function createCooperativeContract(CreateCooperativeContractDTO $dto): SingleCooperativeContractDTO
    {
        $cooperativeContract = $this->cooperativeContractRepository->insertCooperativeContract($dto);
        return SingleCooperativeContractDTO::fromModel($cooperativeContract);
    }

    public function getAllCooperativeContract(?string $tab): array
    {
        if ($tab == 'contract') {
            $cooperativeContracts = $this->cooperativeContractRepository->getAllCooperativeContract();
            return ListCooperativeContractDTO::fromCollection($cooperativeContracts);
        }
        $proposal = $this->proposalSubmissionService->getAllProposal();
        return ListProposalSubmissionDTO::fromCollection($proposal);;
    }

    public function getCooperativeContractForReview(string $app_id): CooperativeContractReviewDTO
    {
        $cooperativeContract = $this->cooperativeContractRepository->getCooperativeContractForReview($app_id);
        return CooperativeContractReviewDTO::fromModel($cooperativeContract);
    }

    public function reviewCooperativeContract(ReviewContractDocumentDTO $request): FinalizedContractDTO
    {
        $cooperativeContract = $this->cooperativeContractRepository->reviewCooperativeContract($request);
        return FinalizedContractDTO::fromModel($cooperativeContract);
    }

    public function getCooperativeContractForFinalization(string $app_id): SingleFinalContractDTO
    {
        $cooperativeContract = $this->cooperativeContractRepository->getCooperativeContractForFinalization($app_id);
        return SingleFinalContractDTO::fromModel($cooperativeContract);
    }

    public function finalizeCooperativeContract(FinalizeContractDocumentDTO $dto): FinalizedContractDTO
    {
        $cooperativeContract = $this->cooperativeContractRepository->finalizeCooperativeContract($dto);
        return FinalizedContractDTO::fromModel($cooperativeContract);
    }

    public function getFinalContractByID(string $app_id): FinalContractDTO
    {
        $cooperativeContract = $this->cooperativeContractRepository->getFinalContractByID($app_id);
        return FinalContractDTO::fromModel($cooperativeContract);
    }
}
