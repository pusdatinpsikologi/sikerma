<?php

namespace App\Http\Controllers;

use Inertia\Inertia;

class FAQController extends Controller
{
    public function getFaq()
    {
        return Inertia::render('faq');
    }
}
