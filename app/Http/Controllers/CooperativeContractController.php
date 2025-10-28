<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Inertia\Inertia;

class CooperativeContractController extends Controller
{

    public function showCooperativeContractForm()
    {
        return Inertia::render('cooperative-contract/add', []);
    }

    public function addCooperativeContract(Request $request) {}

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
