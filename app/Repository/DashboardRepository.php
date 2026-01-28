<?php

namespace App\Repository;

use App\Models\Activity;
use App\Models\ContractPaymentTerm;
use App\Models\CooperativeContract;
use App\Models\Partner;
use App\Models\ProposalSubmission;
use Carbon\Carbon;

class DashboardRepository
{
    public function __construct() {}

    public function getTotalRevenueForTheYear()
    {
        $raw = ContractPaymentTerm::selectRaw('EXTRACT(MONTH FROM due_date) as month, SUM(paid_amount) as total_amount')
            ->whereYear('due_date', now()->year)
            ->groupByRaw('EXTRACT(MONTH FROM due_date)')
            ->pluck('total_amount', 'month');

        $result = collect(range(1, 12))->map(function ($month) use ($raw) {
            return [
                'month' => Carbon::create()->month($month)->format('M'),
                'year' => now()->year,
                'total_amount' => $raw[$month] ?? 0,
            ];
        });
        return $result;
    }

    public function getUpcomingPayment()
    {
        $today = Carbon::today('Asia/Jakarta')->toDateString();
        $upcomingPayment = ContractPaymentTerm::with('cooperativeContract:id,cooperation_name')
            ->whereRaw(
                "(due_date AT TIME ZONE 'UTC' AT TIME ZONE 'Asia/Jakarta')::date >= ?",
                [$today]
            )
            ->where('status', '=', 'Belum Lunas')
            ->select('id', 'cooperative_contract_id', 'app_id', 'due_date', 'amount', 'name')
            ->orderBy('due_date', 'asc')
            ->limit(5)
            ->get();


        return $upcomingPayment;
    }

    public function getCooperations()
    {
        return ProposalSubmission::select('cooperation_area', 'latest_status')
            ->withTrashed()
            ->get();
    }

    public function getTotalPartners()
    {
        return Partner::select('category')->get();
    }

    public function getTotalContracts()
    {
        return CooperativeContract::select('latest_status')->get();
    }

    public function getTotalActivities()
    {
        return Activity::select('status')->get();
    }
}
