<?php

namespace App\Http\Controllers;

use App\DTO\Request\AddPartnerDTO;
use App\DTO\Request\AddPICDTO;
use App\DTO\Request\ReviewProposalDTO;
use App\DTO\Request\SubmitProposalDTO;
use App\Exports\ProposalSubmissionExport;
use App\Services\PartnerService;
use App\Services\ProposalSubmissionService;
use App\Services\UtilService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Maatwebsite\Excel\Facades\Excel;

class ProposalSubmissionController extends Controller
{

    public function __construct(
        private UtilService $utilService,
        private PartnerService $partnerService,
        private ProposalSubmissionService $proposalSubmissionService
    ) {}

    public function showProposalSubmissionForm(Request $request)
    {
        $partner_list = $this->partnerService->getAllPartnerForDropdown($request->category, $request->search);
        $partner_pic = $this->partnerService->getAllPIC($request->partner_id);
        return Inertia::render('proposal-submission/upsert', [
            'partner_list' =>  fn() => $partner_list ?? [],
            'partner_pic' => fn() => $partner_pic ?? [],
        ]);
    }

    public function addPartnerOrPIC(Request $request)
    {
        if ($request->is_pic) {
            $this->addPartnerPIC($request);
            return;
        }
        $validRequest = $request->validate([
            'category' => 'required',
            'name' => 'required',
            'address' => 'required',
            'pic_name' => 'required',
            'pic_occupation' => 'required',
            'email' => 'required|email|unique:users',
            'pic_phone_number' => 'required|string|regex:/^[0-9]+$/|min:10|max:15',
            'partner_logo' => 'nullable|image|max:10240',
        ]);

        if (array_key_exists('partner_logo', $validRequest)) {
            $validRequest['partner_logo'] = [
                'name' => $validRequest['partner_logo']->getClientOriginalName(),
                'mime_type' => $validRequest['partner_logo']->getClientMimeType(),
                'size' => $validRequest['partner_logo']->getSize(),
                'url' => $this->utilService->saveDocument($validRequest['partner_logo'], 'partner-logo')
            ];
        }

        $requestPayloadDTO = AddPartnerDTO::fromRequest($validRequest);
        $newPartner =  $this->partnerService->addPartner($requestPayloadDTO);
        return Inertia::render('proposal-submission/upsert', [
            'partner_list' => fn() => $newPartner ?? [],
        ]);
    }


    public function addPartnerPIC(Request $request)
    {
        $validRequest = $request->validate([
            'partner_id' => 'required',
            'name' => 'required',
            'email' => 'required|email|unique:users',
            'occupation' => 'required',
            'phone_number' => 'required|string|regex:/^[0-9]+$/|min:10|max:15',
        ]);

        $requestPayloadDTO = AddPICDTO::fromRequest($validRequest);
        $newPIC =  $this->partnerService->addPIC($requestPayloadDTO);
        return Inertia::render('proposal-submission/upsert', [
            'partner_pic' => fn() => $newPIC ?? [],
        ]);
    }

    public function getValidRequest(Request $request)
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
            'documents' => 'required|max:10240',
            'draft_contract' => 'nullable|max:10240',
            'contract_type' => 'nullable',
            'attachments' => 'nullable|array',
            'partners' => 'nullable'
        ]);

        if ($request->get('app_id')) {
            $validRequest['app_id'] = $request->get('app_id');
        }

        if ($request->get('funding_type') === 'Nominal') {
            $request->validate(['cooperation_value' => 'required|numeric']);
        }

        if ($request->file('draft_contract') !== null) {
            $request->validate(['contract_type' => 'required']);
        }

        // kalo ada file, simpen dulu
        if (gettype($validRequest['documents']) !== 'array') {
            $validRequest['documents'] =  [
                'name' => $validRequest['documents']->getClientOriginalName(),
                'mime_type' => $validRequest['documents']->getClientMimeType(),
                'size' => $validRequest['documents']->getSize(),
                'url' => $this->utilService->saveDocument($validRequest['documents'], 'proposal-submission')
            ];
        }
        // kalo ada file, simpen dulu
        if (array_key_exists('draft_contract', $validRequest) && gettype($validRequest['draft_contract']) !== 'array') {
            if ($validRequest['draft_contract']) {
                $validRequest['draft_contract'] = [
                    'name' => $validRequest['draft_contract']->getClientOriginalName(),
                    'mime_type' => $validRequest['draft_contract']->getClientMimeType(),
                    'size' => $validRequest['draft_contract']->getSize(),
                    'url' => $this->utilService->saveDocument($validRequest['draft_contract'], 'draft-contract')
                ];
            }
        }
        // kalo ada file, simpen dulu
        if (array_key_exists('attachments', $validRequest)) {
            if ($validRequest['attachments']) {
                $attachments = [];
                foreach ($validRequest['attachments'] as $attachment) {
                    $existing_attachment = gettype($attachment['file']) === 'array';
                    if (!$existing_attachment) {
                        $attachments[] = [
                            'name' => $attachment["file"]->getClientOriginalName(),
                            'mime_type' => $attachment["file"]->getClientMimeType(),
                            'size' => $attachment["file"]->getSize(),
                            'url' => $this->utilService->saveDocument($attachment["file"], 'proposal-attachment')
                        ];
                    } else {
                        $attachments[] = [
                            'name' => $attachment['name'],
                            'mime_type' => $attachment['mime_type'],
                            'size' => $attachment['size'],
                            'url' => $attachment['url'],
                        ];
                    }
                }
                $validRequest['attachments'] = $attachments;
            }
        }
        return $validRequest;
    }

    public function submitProposal(Request $request)
    {
        $validRequest = $this->getValidRequest($request);
        $requestPayloadDTO = SubmitProposalDTO::fromRequest($validRequest);
        $this->proposalSubmissionService->submit($requestPayloadDTO);
        return to_route('cooperative-contracts', ['tab' => 'pengajuan']);
    }

    public function updateProposal(Request $request)
    {
        $validRequest = $this->getValidRequest($request);
        $requestPayloadDTO = SubmitProposalDTO::fromRequest($validRequest);
        $this->proposalSubmissionService->update($requestPayloadDTO);
        return to_route('proposal-detail', ['id' => $requestPayloadDTO->app_id]);
    }

    public function getProposalSubmissionByID(Request $request)
    {
        $app_id = $request->id;
        $userRole = auth()->guard('web')->user()->roles->first()?->name;
        $proposalSubmission = [];

        if ($userRole == 'approver' || $userRole == 'admin' || $userRole == 'supervisor') {
            $proposalSubmission = $this->proposalSubmissionService->getProposalSubmissionByIdForApprover($app_id);
        } else {
            $proposalSubmission = $this->proposalSubmissionService->getProposalSubmissionByID($app_id);
        }
        return Inertia::render('proposal-submission/detail', [
            'proposal_submission' => fn() => $proposalSubmission,
        ]);
    }

    public function showProposalSubmissionFormForEdit(Request $request, string $app_id)
    {
        $userRole = auth()->guard('web')->user()->roles->first()?->name;
        $proposalSubmission = [];

        if ($userRole == 'approver') {
            $proposalSubmission = $this->proposalSubmissionService->getProposalSubmissionByIdForApprover($app_id);
        } else {
            $proposalSubmission = $this->proposalSubmissionService->getProposalSubmissionByID($app_id);
        }
        $partner_list = $this->partnerService->getAllPartnerForDropdown($request->category ?? $proposalSubmission->partners[0]->partner_type, $request->search);
        $partner_pic = $this->partnerService->getAllPIC($request->partner_id);

        return Inertia::render('proposal-submission/upsert', [
            'partner_list' => fn() => $partner_list ?? [],
            'partner_pic' => fn() => $partner_pic ?? [],
            'proposal_submission' => fn() => $proposalSubmission,
        ]);
    }

    public function getProposalSubmissionPreviewByID(Request $request)
    {
        $app_id = $request->id;
        $userRole = auth()->guard('web')->user()->roles->first()?->name;
        $proposalSubmission = [];

        if ($userRole == 'approver') {
            $proposalSubmission = $this->proposalSubmissionService->getProposalSubmissionByIdForApprover($app_id);
        } else {
            $proposalSubmission = $this->proposalSubmissionService->getProposalSubmissionByID($app_id);
        }
        return Inertia::render('proposal-submission/preview', [
            'proposal_submission' => $proposalSubmission,
        ]);
    }

    public function cancelProposal(Request $request)
    {
        $validRequest = $request->validate([
            'app_id' => 'required|string',
        ]);

        if (!$validRequest) return;
        $this->proposalSubmissionService->cancelProposal($request->app_id);
        return to_route('cooperative-contracts', ['tab' => 'pengajuan']);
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

    public function downloadProposalSubmission()
    {
        return Excel::download(new ProposalSubmissionExport($this->utilService), 'pengajuan-kerjasama.xlsx');
    }
}
