<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class ProposalSubmissionController extends Controller
{

    public function showProposalSubmissionForm()
    {
        return Inertia::render('proposal-submission/upsert', []);
    }

    public function addProposalSubmission(Request $request) {}

    public function getProposalSubmissionByID(Request $request)
    {
        return Inertia::render('proposal-submission/detail', []);
    }

    public function getAllProposalSubmissions()
    {
        return Inertia::render('proposal-submission/index', []);
    }

    public function editProposalSubmission(Request $request) {}
}
