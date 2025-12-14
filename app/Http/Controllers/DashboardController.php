<?php

namespace App\Http\Controllers;

use App\Services\DashboardService;
use Inertia\Inertia;

class DashboardController extends Controller
{
    public function __construct(private readonly DashboardService $dashboardService) {}

    public function getDashboardStats()
    {
        $stats = $this->dashboardService->getDashboardStats();
        return Inertia::render('dashboard', ['dashboard' => fn() => $stats]);
    }
}
