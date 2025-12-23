<?php

namespace App\Services;

use App\DTO\Request\ReviewProposalDTO;
use App\DTO\Request\SubmitProposalDTO;
use App\DTO\Response\DetailProposalSubmissionDTO;
use App\DTO\Response\ListProposalSubmissionDTO;
use App\DTO\Response\SingleProposalSubmissionDTO;
use App\Events\ApprovedProposalEvent;
use App\Events\CanceledProposalByInitiatorEvent;
use App\Events\CanceledProposalFromInitiatorEvent;
use App\Events\ProposalRevisionEvent;
use App\Events\RejectedProposalEvent;
use App\Events\SubmittedProposalForApproverEvent;
use App\Events\SubmittedProposalForInitiatorEvent;
use App\Models\ProposalSubmission;
use App\Repository\ProposalSubmissionRepository;
use Illuminate\Http\Request;

class ProposalSubmissionService
{

    public function __construct(
        private readonly ProposalSubmissionRepository $proposalSubmissionRepository,
    ) {}

    public function submit(SubmitProposalDTO $dto): SingleProposalSubmissionDTO
    {
        $user = auth()->guard('web')->user();
        $user_role = $user->roles->first()?->name;

        $newProposal = null;
        if ($user_role === 'approver') { // civitas as a approver
            $newProposal = $this->proposalSubmissionRepository->insertProposalByApprover($dto);
        } else if ($user_role === 'inisiator_eksekutor' && $user->partner_id !== null) { // partner
            $newProposal = $this->proposalSubmissionRepository->insertProposalByPartner($dto);
        } else { // civitas only
            $newProposal = $this->proposalSubmissionRepository->insertProposal($dto);
        }
        $all_proposals = ProposalSubmission::with('approvals')->where('latest_status', '=', 'Menunggu Persetujuan')->get()->all();
        event(new SubmittedProposalForInitiatorEvent($newProposal)); //send notification to initiator
        if ($user_role !== 'approver') {
            event(new SubmittedProposalForApproverEvent($all_proposals)); //send notification to approver
        }
        return SingleProposalSubmissionDTO::fromModel($newProposal);
    }

    public function update(SubmitProposalDTO $dto): SingleProposalSubmissionDTO
    {
        $user = auth()->guard('web')->user();
        $user_role = $user->roles->first()?->name;

        $newProposal = null;
        if ($user_role === 'approver') { // civitas as a approver
            $newProposal = $this->proposalSubmissionRepository->updateProposalByApprover($dto);
        } else if ($user_role === 'inisiator_eksekutor' && $user->partner_id !== null) { // partner
            $newProposal = $this->proposalSubmissionRepository->updateProposalByPartner($dto);
        } else { // civitas only
            $newProposal = $this->proposalSubmissionRepository->updateProposalByInitiator($dto);
        }
        return SingleProposalSubmissionDTO::fromModel($newProposal);
    }

    public function getAllProposal(Request $request): array
    {
        $userRole = auth()->guard('web')->user()->roles->first()?->name;
        $allProposalSubmissions = [];

        if ($userRole == 'approver' || $userRole == 'supervisor' || $userRole == 'admin') {
            $allProposalSubmissions = $this->getAllProposalExceptInitiator($request);
        } else {
            $allProposalSubmissions = $this->getAllProposalFromInitiator($request);
        }
        return $allProposalSubmissions;
    }

    public function getAllProposalForDashboard(Request $request): array
    {
        $userRole = auth()->guard('web')->user()->roles->first()?->name;
        $allProposalSubmissions = [];

        if ($userRole == 'approver' || $userRole == 'supervisor' || $userRole == 'admin') {
            $allProposalSubmissions = $this->getAllProposalExceptInitiatorForDashboard($request);
        } else {
            $allProposalSubmissions = $this->getAllProposalFromInitiatorForDashboard($request);
        }
        return $allProposalSubmissions;
    }

    public function getAllProposalFromInitiator(Request $request): array
    {
        $allProposal = $this->proposalSubmissionRepository->getAllProposalFromInitiator($request);
        return ListProposalSubmissionDTO::fromCollection($allProposal);
    }

    public function getAllProposalExceptInitiator(Request $request): array
    {
        $allProposal = $this->proposalSubmissionRepository->getAllProposalExceptInitiator($request);
        return ListProposalSubmissionDTO::fromCollection($allProposal);
    }

    public function getAllProposalFromInitiatorForDashboard(Request $request): array
    {
        $allProposal = $this->proposalSubmissionRepository->getAllProposalFromInitiatorForDashboard($request);
        return ListProposalSubmissionDTO::fromCollection($allProposal);
    }

    public function getAllProposalExceptInitiatorForDashboard(Request $request): array
    {
        $allProposal = $this->proposalSubmissionRepository->getAllProposalExceptInitiatorForDashboard($request);
        return ListProposalSubmissionDTO::fromCollection($allProposal);
    }

    public function getApprovedProposal(string $app_id): DetailProposalSubmissionDTO
    {
        $proposal = $this->proposalSubmissionRepository->getApprovedProposal($app_id);
        return DetailProposalSubmissionDTO::fromModel($proposal);
    }

    public function getProposalSubmissionByID(string $app_id): DetailProposalSubmissionDTO
    {
        $proposal = $this->proposalSubmissionRepository->getProposalSubmissionByID($app_id);
        return DetailProposalSubmissionDTO::fromModel($proposal);
    }

    public function cancelProposal(string $app_id): DetailProposalSubmissionDTO
    {
        $proposal = $this->proposalSubmissionRepository->cancelProposal($app_id);
        event(new CanceledProposalByInitiatorEvent($proposal)); //send notification to initiator
        event(new CanceledProposalFromInitiatorEvent($proposal)); //send notification to approver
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

        if ($proposal->latest_status === 'Revisi') {
            event(new ProposalRevisionEvent($proposal));
        }

        if ($proposal->latest_status === 'Disetujui') {
            event(new ApprovedProposalEvent($proposal));
        }

        if ($proposal->latest_status === 'Ditolak') {
            event(new RejectedProposalEvent($proposal));
        }
        return DetailProposalSubmissionDTO::fromModel($proposal);
    }
}
