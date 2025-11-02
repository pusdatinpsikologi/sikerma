<?php

namespace App\Http\Controllers;

use App\Services\CooperativeContractService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class CooperativeContractController extends Controller
{

    public function __construct(private readonly CooperativeContractService $cooperativeContractService) {}

    public function showCooperativeContractForm(Request $request)
    {
        $approvedProposal = $this->cooperativeContractService->getApprovedProposal($request->id);
        return Inertia::render('cooperative-contract/add', [
            'approved_proposal' => $approvedProposal,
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

            'payment_terms' => 'required|array',
            'payment_terms.*.id' => 'required|string',
            'payment_terms.*.amount' => 'required|string',
            'payment_terms.*.due_date' => 'required|date',
        ]);
        dd($validRequest);
    }

    public function getAllCooperativeContracts()
    {
        return Inertia::render('cooperative-contract/index', []);
    }

    public function showCooperativeContractInReviewForm()
    {
        return Inertia::render('cooperative-contract/detail-in-review', []);
    }

    public function showCooperativeContractInFinalizationForm()
    {
        return Inertia::render('cooperative-contract/detail-in-finalization', []);
    }

    public function showCooperativeContractInActiveForm()
    {
        return Inertia::render('cooperative-contract/detail-in-active', []);
    }

    public function editCooperativeContractInReview(Request $request) {}

    public function editCooperativeContractInFinalization(Request $request) {}

    public function editCooperativeContractInActive(Request $request) {}
}
