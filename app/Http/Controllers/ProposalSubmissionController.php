<?php

namespace App\Http\Controllers;

use App\DTO\Request\AddPartnerDTO;
use App\DTO\Request\ReviewProposalDTO;
use App\DTO\Request\SubmitProposalDTO;
use App\Services\PartnerService;
use App\Services\ProposalSubmissionService;
use App\Services\UtilService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class ProposalSubmissionController extends Controller
{

    public function __construct(
        private UtilService $utilService,
        private PartnerService $partnerService,
        private ProposalSubmissionService $proposalSubmissionService
    ) {}

    public function showProposalSubmissionForm(Request $request)
    {
        $partner_list = $this->partnerService->getAllPartnerForDropdoown($request->search);
        return Inertia::render('proposal-submission/upsert', [
            'partner_list' => $partner_list ?? [],
        ]);
    }

    public function addPartner(Request $request)
    {
        $validRequest = $request->validate([
            'category' => 'required',
            'name' => 'required',
            'address' => 'required',
            'pic_name' => 'required',
            'pic_occupation' => 'required',
            'email' => 'required|email|unique:users',
            'pic_phone_number' => 'required|string|regex:/^[0-9]+$/|min:10|max:15',
        ]);

        $requestPayloadDTO = AddPartnerDTO::fromRequest($validRequest);
        $newPartner =  $this->partnerService->addPartner($requestPayloadDTO);
        return Inertia::render('proposal-submission/upsert', [
            'partner_list' => $newPartner ?? [],
        ]);
    }

    // for iniator only
    public function getAllProposalSubmission()
    {
        $userRole = auth()->guard('web')->user()->roles()->first()?->name;
        $allProposalSubmissions = [];

        if ($userRole == 'approver' || $userRole == 'supervisor' || $userRole == 'admin') {
            $allProposalSubmissions = $this->proposalSubmissionService->getAllProposalExceptInitiator();
        } else {
            $allProposalSubmissions = $this->proposalSubmissionService->getAllProposalFromInitiator();
        }
        return Inertia::render('proposal-submission/index', [
            'proposal_submissions' => $allProposalSubmissions ?? [],
        ]);
    }

    public function submitProposal(Request $request)
    {
        $validRequest = $request->validate([
            'cooperation_area' => 'required',
            'cooperation_activity' => 'required',
            'submission_response_deadline' => 'required',
            'cooperation_name' => 'required',
            'cooperation_scope' => 'required',
            'cooperation_period_in_numeric' => 'required',
            'cooperation_period_in_text' => 'required',
            'funding_type' => 'required',
            'cooperation_value' => 'nullable',
            'documents' => 'required',
            'draft_contract' => 'nullable',
            'contract_type' => 'nullable',
            'attachments' => 'nullable',
            'partner_id' => 'nullable'
        ]);

        $validRequest['documents'] = $this->utilService->saveDocument($validRequest['documents'], 'proposal-submission');

        $requestPayloadDTO = SubmitProposalDTO::fromRequest($validRequest);
        $this->proposalSubmissionService->submit($requestPayloadDTO);
        return to_route('proposal-submissions');
    }

    public function getProposalSubmissionByID(Request $request)
    {
        $app_id = $request->id;
        $userRole = auth()->guard('web')->user()->roles()->first()?->name;
        $proposalSubmission = [];

        if ($userRole == 'approver') {
            $proposalSubmission = $this->proposalSubmissionService->getProposalSubmissionByIdForApprover($app_id);
        } else {
            $proposalSubmission = $this->proposalSubmissionService->getProposalSubmissionByID($app_id);
        }
        return Inertia::render('proposal-submission/detail', [
            'proposal_submission' => $proposalSubmission,
        ]);
    }

    public function reviewProposal(Request $request)
    {
        $validRequest = $request->validate([
            'proposal_submission_id' => 'required|string',
            'status' => 'required|string',
            'notes' => 'nullable',
        ]);
        $requestPayloadDTO = ReviewProposalDTO::fromRequest($validRequest);
        $this->proposalSubmissionService->review($requestPayloadDTO);
    }
}
