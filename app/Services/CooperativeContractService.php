<?php

namespace App\Services;

use App\DTO\Request\CreateCooperativeContractDTO;
use App\DTO\Request\FinalizeContractDocumentDTO;
use App\DTO\Request\ReviewContractDocumentDTO;
use App\DTO\Request\UploadDraftContractDTO;
use App\DTO\Response\ContractPreviewDTO;
use App\DTO\Response\CooperativeContractReviewDTO;
use App\DTO\Response\DetailApprovedProposalDTO;
use App\DTO\Response\FinalizedContractDTO;
use App\DTO\Response\ListCooperativeContractDTO;
use App\DTO\Response\SingleCooperativeContractDTO;
use App\DTO\Response\SingleFinalContractDTO;
use App\Events\CancelContractEvent;
use App\Events\FinalContractEvent;
use App\Events\FinalizeContractEvent;
use App\Events\ProcessToContractEvent;
use App\Repository\CooperativeContractRepository;
use App\Repository\ProposalSubmissionRepository;
use Illuminate\Http\Request;

class CooperativeContractService
{
    /**
     * Create a new class instance.
     */
    public function __construct(
        private readonly ProposalSubmissionRepository $proposalSubmissionRepository,
        private readonly CooperativeContractRepository $cooperativeContractRepository
    ) {}

    public function getApprovedProposal(string $app_id): DetailApprovedProposalDTO
    {
        $approvedProposal = $this->proposalSubmissionRepository->getApprovedProposal($app_id);
        return DetailApprovedProposalDTO::fromModel($approvedProposal);
    }

    public function createCooperativeContract(CreateCooperativeContractDTO $dto): SingleCooperativeContractDTO
    {
        $userRole = auth()->guard('web')->user()->roles[0]->name;
        $cooperativeContract = $this->cooperativeContractRepository->insertCooperativeContract($dto);
        event(new ProcessToContractEvent($cooperativeContract, $userRole, auth()->guard('web')->user()->id));
        return SingleCooperativeContractDTO::fromModel($cooperativeContract);
    }

    public function getAllCooperativeContract(Request $request): array
    {
        $cooperativeContracts = $this->cooperativeContractRepository->getAllCooperativeContract($request);
        return ListCooperativeContractDTO::fromCollection($cooperativeContracts);
    }

    public function getCooperativeContractForReview(string $app_id): CooperativeContractReviewDTO
    {
        $cooperativeContract = $this->cooperativeContractRepository->getCooperativeContractForReview($app_id);
        return CooperativeContractReviewDTO::fromModel($cooperativeContract);
    }

    public function reviewCooperativeContract(ReviewContractDocumentDTO $request): FinalizedContractDTO
    {
        $cooperativeContract = $this->cooperativeContractRepository->reviewCooperativeContract($request);
        event(new FinalizeContractEvent($cooperativeContract));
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
        event(new FinalContractEvent($cooperativeContract));
        return FinalizedContractDTO::fromModel($cooperativeContract);
    }

    public function getContractPreview(string $app_id): ContractPreviewDTO
    {
        $cooperativeContract = $this->cooperativeContractRepository->getContractPreview($app_id);
        return ContractPreviewDTO::fromModel($cooperativeContract);
    }

    public function uploadDraftContract(UploadDraftContractDTO $request, string $contract_id)
    {
        return $this->cooperativeContractRepository->uploadDraftContract($request, $contract_id);
    }

    public function removeDraftContract(string $document_id)
    {
        return $this->cooperativeContractRepository->removeDraftContract($document_id);
    }

    public function cancelContract(string $notes, string $contract_id)
    {
        $canceled_contract = $this->cooperativeContractRepository->cancelContract($notes, $contract_id);
        event(new CancelContractEvent($canceled_contract));
        return $canceled_contract;
    }
}
