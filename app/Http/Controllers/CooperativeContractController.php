<?php

namespace App\Http\Controllers;

use App\DTO\Request\CreateCooperativeContractDTO;
use App\DTO\Request\FinalizeContractDocumentDTO;
use App\DTO\Request\ReviewContractDocumentDTO;
use App\Services\CooperativeContractService;
use App\Services\ProposalSubmissionService;
use App\Services\UtilService;
use Illuminate\Http\Request;
use Inertia\Inertia;


class CooperativeContractController extends Controller
{

    public function __construct(
        private readonly ProposalSubmissionService $proposalSubmissionService,
        private readonly CooperativeContractService $cooperativeContractService,
        private readonly UtilService $utilService
    ) {}

    public function showCooperativeContractForm(Request $request)
    {
        $approvedProposal = $this->cooperativeContractService->getApprovedProposal($request->id);
        return Inertia::render('cooperative-contract/add', [
            'approved_proposal' => fn() => $approvedProposal,
        ]);
    }

    public function addCooperativeContract(Request $request)
    {
        $validRequest = $request->validate([
            'approved_proposal' => 'required|array',
            'approved_proposal.app_id' => 'required|string',
            'approved_proposal.cooperation_name' => 'required|string',
            'approved_proposal.cooperation_area' => 'required|string',
            'approved_proposal.cooperation_activity' => 'required|string',
            'approved_proposal.finalization_deadline' => 'required|date',
            'approved_proposal.cooperation_scope' => 'required|string',
            'approved_proposal.cooperation_period_in_numeric' => 'required|string',
            'approved_proposal.cooperation_period_in_text' => 'required|string',
            'approved_proposal.start_contract' => 'required|date',
            'approved_proposal.end_contract' => 'required|date',
            'approved_proposal.undersigned_parties_from_university' => 'required|string',
            'approved_proposal.university_position' => 'required|string',
            'approved_proposal.undersigned_parties_from_partner' => 'required|string',
            'approved_proposal.partner_position' => 'required|string',
            'approved_proposal.draft_contract' => 'required|file',
            'approved_proposal.contract_type' => 'required|string',
            'approved_proposal.funding_type' => 'required|string',
            'approved_proposal.cooperation_value' => 'required|string',
            'approved_proposal.partners' => 'nullable|array',

            'payment_terms' => 'required|array',
            'payment_terms.*.app_id' => 'required|string',
            'payment_terms.*.amount' => 'required|string',
            'payment_terms.*.due_date' => 'required|date',
        ]);

        $draftContract = $validRequest['approved_proposal']['draft_contract'];
        $file_name = $draftContract->getClientOriginalName();
        $mime_type = $draftContract->getClientMimeType();
        $size = $draftContract->getSize();
        $firstDraftContract = [
            'version_name' => 'Versi 1',
            'file_name' => $file_name,
            'mime_type' => $mime_type,
            'size' => $size,
        ];
        $draftContractURL = $this->utilService->saveDocument($validRequest['approved_proposal']['draft_contract'], 'cooperative-contract');
        $firstDraftContract['url'] = $draftContractURL;

        $mappedValidRequest = [
            'approved_proposal_id' => $validRequest['approved_proposal']['app_id'],
            'cooperation_area' => $validRequest['approved_proposal']['cooperation_area'],
            'cooperation_activity' => $validRequest['approved_proposal']['cooperation_activity'],
            'finalization_deadline' => $validRequest['approved_proposal']['finalization_deadline'],
            'cooperation_name' => $validRequest['approved_proposal']['cooperation_name'],
            'cooperation_scope' => $validRequest['approved_proposal']['cooperation_scope'],
            'cooperation_period_in_numeric' => $validRequest['approved_proposal']['cooperation_period_in_numeric'],
            'cooperation_period_in_text' => $validRequest['approved_proposal']['cooperation_period_in_text'],
            'start_contract' => $validRequest['approved_proposal']['start_contract'],
            'end_contract' => $validRequest['approved_proposal']['end_contract'],
            'undersigned_parties_from_university' => $validRequest['approved_proposal']['undersigned_parties_from_university'],
            'university_position' => $validRequest['approved_proposal']['university_position'],
            'undersigned_parties_from_partner' => $validRequest['approved_proposal']['undersigned_parties_from_partner'],
            'partner_position' => $validRequest['approved_proposal']['partner_position'],
            'partners' => $validRequest['approved_proposal']['partners'],
            'draft_contract' => $firstDraftContract,
            'contract_type' => $validRequest['approved_proposal']['contract_type'],
            'funding_type' => $validRequest['approved_proposal']['funding_type'],
            'cooperation_value' => $validRequest['approved_proposal']['cooperation_value'],
            'payment_terms' => $validRequest['payment_terms'],
        ];

        $requestPayloadDTO = CreateCooperativeContractDTO::fromRequest($mappedValidRequest);
        $this->cooperativeContractService->createCooperativeContract($requestPayloadDTO);
        return to_route('cooperative-contracts');
    }

    public function getAllCooperativeContracts(Request $request)
    {
        if ($request->tab === 'pengajuan') {
            $proposal_submission = $this->proposalSubmissionService->getAllProposal($request);
        } else if ($request->tab === 'kontrak') {
            $cooperativeContracts = $this->cooperativeContractService->getAllCooperativeContract($request->tab);
        } else {
            $proposal_submission = $this->proposalSubmissionService->getAllProposal($request);
        }
        return Inertia::render('cooperative-contract/index', [
            'proposal_submissions' => fn() => $proposal_submission ?? [],
            'cooperative_contracts' => fn() => $cooperativeContracts ?? [],
            'contractTab' => $request->tab ?? 'pengajuan',
        ]);
    }

    public function showCooperativeContractInReviewForm(Request $request)
    {
        $cooperativeContractReview = $this->cooperativeContractService->getCooperativeContractForReview($request->id);
        return Inertia::render('cooperative-contract/detail-in-review', [
            'cooperative_contract_review' => fn() => $cooperativeContractReview,
        ]);
    }

    public function reviewCooperativeContract(Request $request)
    {
        $validatedRequest = $request->validate([
            'cooperative_contract_id' => 'required|string',
            'document_id' => 'required|string',
            'notes' => 'required|string',
        ]);

        $requestPayloadDTO = ReviewContractDocumentDTO::fromRequest($validatedRequest);
        $this->cooperativeContractService->reviewCooperativeContract($requestPayloadDTO);
        return to_route('cooperative-contracts');
    }

    public function showCooperativeContractInFinalizationForm(Request $request)
    {
        $cooperativeContractFinal = $this->cooperativeContractService->getCooperativeContractForFinalization($request->id);
        return Inertia::render(
            'cooperative-contract/detail-in-finalization',
            [
                'cooperative_contract_final' => fn() => $cooperativeContractFinal,
            ]
        );
    }

    public function finalizeCooperativeContract(Request $request)
    {
        $validRequest = $request->validate([
            'app_id' => 'required|string',
            'code' => 'required|string',
            'initiator_name' => 'required|string',
            'cooperation_name' => 'required|string',
            'implementer' => 'required|string',
            'pic_implementer' => 'required|string',
            'final_document_version' => 'required|array',
            'reference_number' => 'required|string',
            'cooperation_period_in_numeric' => 'required|string',
            'cooperation_period_in_text' => 'required|string',
            'start_contract' => 'required|date',
            'end_contract' => 'required|date',
            'undersigned_parties_from_university' => 'nullable|string',
            'university_position' => 'nullable|string',
            'undersigned_parties_from_partner' => 'nullable|string',
            'partner_position' => 'nullable|string',
            'partners' => 'nullable|array',
            'fund_type' => 'required|string',
            'cooperation_value' => 'required|string',
            'payment_terms' => 'required|array',
            'latest_status' => 'nullable|string',
        ]);

        $requestPayloadDTO = FinalizeContractDocumentDTO::fromRequest($validRequest);
        $this->cooperativeContractService->finalizeCooperativeContract($requestPayloadDTO);
        return to_route('cooperative-contracts');
    }

    public function getFinalContractByID(Request $request)
    {
        $app_id = $request->id;
        $cooperativeContract = $this->cooperativeContractService->getFinalContractByID($app_id);
        return Inertia::render('cooperative-contract/final', [
            'cooperative_contract_final' => fn() => $cooperativeContract,
        ]);
    }

    public function downloadContract(Request $request)
    {
        return response()->download(storage_path('app/private/cooperative-contract/' . $request->file_name));
    }
}
