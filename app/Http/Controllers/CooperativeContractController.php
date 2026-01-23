<?php

namespace App\Http\Controllers;

use App\DTO\Request\CreateCooperativeContractDTO;
use App\DTO\Request\FinalizeContractDocumentDTO;
use App\DTO\Request\ReviewContractDocumentDTO;
use App\DTO\Request\UploadDraftContractDTO;
use App\Exports\CooperativeContractExport;
use App\Services\CooperativeContractService;
use App\Services\ProposalSubmissionService;
use App\Services\UtilService;
use Blaspsoft\Doxswap\Facades\Doxswap;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Maatwebsite\Excel\Facades\Excel;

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
            'app_id' => 'required|string',
            'cooperation_name' => 'required|string',
            'cooperation_area' => 'required|string',
            'cooperation_activity' => 'required|string',
            'finalization_deadline' => 'required|date',
            'cooperation_scope' => 'required|string',
            'cooperation_period_in_numeric' => 'required|string',
            'cooperation_period_in_text' => 'required|string',
            'start_contract' => 'required|date',
            'end_contract' => 'required|date',
            'undersigned_parties_from_university' => 'required|string',
            'university_position' => 'required|string',
            'undersigned_parties_from_partner' => 'required|string',
            'partner_position' => 'required|string',
            'draft_contract' => 'required', // can be file or array.
            'contract_type' => 'required|string',
            'funding_type' => 'required|string',
            'cooperation_value' => 'nullable',
            'partners' => 'nullable|array',
            'payment_terms' => 'nullable|array',
            'payment_terms.*.app_id' => 'nullable|string',
            'payment_terms.*.amount' => 'nullable|string',
            'payment_terms.*.due_date' => 'nullable|date',
        ]);

        if ($request->get('funding_type') === 'Nominal') {
            $request->validate([
                'cooperation_value' => 'required|numeric',
                'payment_terms' => 'required|array',
                'payment_terms.*.app_id' => 'required|string',
                'payment_terms.*.amount' => 'required|string',
                'payment_terms.*.due_date' => 'required|date',
            ]);
        }

        $draftContract = $validRequest['draft_contract'];

        $firstDraftContract = [];
        if (gettype($draftContract) !== 'array') {
            $file_name = $draftContract->getClientOriginalName();
            $mime_type = $draftContract->getClientMimeType();
            $size = $draftContract->getSize();
            $firstDraftContract = [
                'version_name' => 'Versi 1',
                'name' => $file_name,
                'mime_type' => $mime_type,
                'size' => $size,
            ];

            $draftContractURL = $this->utilService->saveDocument($draftContract, 'draft-contract');
            $firstDraftContract['url'] = $draftContractURL;

            if ($mime_type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
                /** @var \Blaspsoft\Doxswap\ConversionResult $pdfFile */
                $pdfFile = Doxswap::convert($file_name, 'pdf');
                $firstDraftContract['url_preview'] = '/private/draft-contract/' . $pdfFile->outputFilename;
            } else {
                $firstDraftContract['url_preview'] = $draftContractURL;
            }
        } else {
            $draftContract["version_name"] = 'Versi 1';
            $firstDraftContract = $draftContract;

            if ($firstDraftContract['mime_type'] === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
                /** @var \Blaspsoft\Doxswap\ConversionResult $pdfFile */
                $pdfFile = Doxswap::convert(basename($firstDraftContract['url']), 'pdf');
                $firstDraftContract['url_preview'] = '/private/draft-contract/' . $pdfFile->outputFilename;
            } else {
                $firstDraftContract['url_preview'] = $draftContract['url'];
            }
        }

        $mappedValidRequest = [
            'approved_proposal_id' => $validRequest['app_id'],
            'cooperation_area' => $validRequest['cooperation_area'],
            'cooperation_activity' => $validRequest['cooperation_activity'],
            'finalization_deadline' => $validRequest['finalization_deadline'],
            'cooperation_name' => $validRequest['cooperation_name'],
            'cooperation_scope' => $validRequest['cooperation_scope'],
            'cooperation_period_in_numeric' => $validRequest['cooperation_period_in_numeric'],
            'cooperation_period_in_text' => $validRequest['cooperation_period_in_text'],
            'start_contract' => $validRequest['start_contract'],
            'end_contract' => $validRequest['end_contract'],
            'undersigned_parties_from_university' => $validRequest['undersigned_parties_from_university'],
            'university_position' => $validRequest['university_position'],
            'undersigned_parties_from_partner' => $validRequest['undersigned_parties_from_partner'],
            'partner_position' => $validRequest['partner_position'],
            'partners' => $validRequest['partners'],
            'draft_contract' => $firstDraftContract,
            'contract_type' => $validRequest['contract_type'],
            'funding_type' => $validRequest['funding_type'],
            'cooperation_value' => $validRequest['cooperation_value'],
            'payment_terms' => $validRequest['payment_terms'],
        ];

        $requestPayloadDTO = CreateCooperativeContractDTO::fromRequest($mappedValidRequest);
        $this->cooperativeContractService->createCooperativeContract($requestPayloadDTO);
        return to_route('cooperative-contracts', ['tab' => 'kontrak']);
    }

    public function getAllCooperativeContracts(Request $request)
    {
        if ($request->tab === 'pengajuan') {
            $proposal_submission = $this->proposalSubmissionService->getAllProposal($request);
        } else if ($request->tab === 'kontrak') {
            $cooperativeContracts = $this->cooperativeContractService->getAllCooperativeContract($request);
        } else {
            $proposal_submission = $this->proposalSubmissionService->getAllProposal($request);
        }

        return Inertia::render('cooperative-contract/index', [
            'total_proposal' =>  count(isset($proposal_submission) ? $proposal_submission : []),
            'ongoing_proposal' => count(isset($proposal_submission) ? array_filter($proposal_submission, function ($proposal) {
                return $proposal->latest_status === 'Menunggu Persetujuan' || $proposal->latest_status === 'Revisi';
            }) : []),
            'completed_proposal' => count(isset($proposal_submission) ? array_filter($proposal_submission, function ($proposal) {
                return $proposal->latest_status === 'Disetujui';
            }) : []),
            'rejected_proposal' => count(isset($proposal_submission) ? array_filter($proposal_submission, function ($proposal) {
                return $proposal->latest_status === 'Ditolak';
            }) : []),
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
            'notes' => 'nullable|string',
        ]);

        $requestPayloadDTO = ReviewContractDocumentDTO::fromRequest($validatedRequest);
        $this->cooperativeContractService->reviewCooperativeContract($requestPayloadDTO);
        return to_route('cooperative-contracts', ['tab' => 'kontrak']);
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
            'cooperation_value' => 'nullable|string',
            'payment_terms' => 'nullable|array',
            'payment_terms.*.app_id' => 'nullable|string',
            'payment_terms.*.amount' => 'nullable|string',
            'payment_terms.*.due_date' => 'nullable|date',
            'latest_status' => 'nullable|string',
        ]);

        if ($request->get('fund_type') === 'Nominal') {
            $request->validate([
                'cooperation_value' => 'required|numeric',
                'payment_terms' => 'required|array',
                'payment_terms.*.app_id' => 'required|string',
                'payment_terms.*.amount' => 'required|string',
                'payment_terms.*.due_date' => 'required|date',
            ]);
        }
        $requestPayloadDTO = FinalizeContractDocumentDTO::fromRequest($validRequest);
        $this->cooperativeContractService->finalizeCooperativeContract($requestPayloadDTO);
        return to_route('cooperative-contracts', ['tab' => 'kontrak']);
    }

    public function getContractPreview(string $app_id)
    {
        $cooperativeContract = $this->cooperativeContractService->getContractPreview($app_id);
        return Inertia::render('cooperative-contract/preview', [
            'cooperative_contract_preview' => fn() => $cooperativeContract,
        ]);
    }

    public function uploadDraftContract(Request $request, string $id)
    {
        $validRequest = $request->validate([
            'file' => 'required|file',
            'version_name' => 'required|string',
            'notes' => 'required|string',
        ]);

        $draftContract = $validRequest['file'];
        $file_name = $draftContract->getClientOriginalName();
        $mime_type = $draftContract->getClientMimeType();
        $size = $draftContract->getSize();
        $firstDraftContract = [
            'version_name' => $request->version_name,
            'name' => $file_name,
            'mime_type' => $mime_type,
            'size' => $size,
        ];
        $draftContractURL = $this->utilService->saveDocument($validRequest['file'], 'draft-contract');
        $firstDraftContract['url'] = $draftContractURL;

        if ($mime_type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
            /** @var \Blaspsoft\Doxswap\ConversionResult $pdfFile */
            $pdfFile = Doxswap::convert($file_name, 'pdf');
            $firstDraftContract['url_preview'] = '/private/draft-contract/' . $pdfFile->outputFilename;
        } else {
            $firstDraftContract['url_preview'] = $draftContractURL;
        }
        $validRequest['file'] = $firstDraftContract;

        $requestPayloadDTO = UploadDraftContractDTO::fromRequest($validRequest);
        $this->cooperativeContractService->uploadDraftContract($requestPayloadDTO, $id);
    }

    public function removeDraftContract(string $_, string $document_id)
    {
        $this->cooperativeContractService->removeDraftContract($document_id);
    }

    public function cancelContract(Request $request, string $id)
    {
        $validRequest = $request->validate([
            'notes' => 'required|string',
        ]);

        $this->cooperativeContractService->cancelContract($validRequest['notes'], $id);
        return to_route('cooperative-contracts', ['tab' => 'pengajuan']);
    }

    public function downloadCooperativeContract()
    {
        return Excel::download(new CooperativeContractExport($this->utilService), 'perjanjian-kerjasama.xlsx');
    }
}
