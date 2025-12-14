<?php

namespace App\Services;

use App\DTO\Response\DashboardDTO;
use App\Repository\DashboardRepository;

class DashboardService
{
    public function __construct(private readonly DashboardRepository $dashboardRepository) {}

    public function getDashboardStats(): array
    {
        $totalRevenueForTheYear = $this->dashboardRepository->getTotalRevenueForTheYear();
        $upcomingPayment = $this->dashboardRepository->getUpcomingPayment();
        $cooperations = $this->dashboardRepository->getCooperations();
        $partners = $this->dashboardRepository->getTotalPartners();
        $contracts = $this->dashboardRepository->getTotalContracts();
        $activities = $this->dashboardRepository->getTotalActivities();

        return DashboardDTO::fromCollection([
            'one_year_revenue' => $totalRevenueForTheYear,
            'upcoming_payment' => $upcomingPayment,
            'cooperations' => $cooperations,
            'partners' => $partners,
            'contracts' => $contracts,
            'activities' => $activities,
        ]);
    }
}
