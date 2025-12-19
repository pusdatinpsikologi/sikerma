<?php

namespace App\Repository;

use App\Models\Activity;
use App\Models\ContractPaymentTerm;
use App\Models\CooperativeContract;
use App\Models\Notification;
use App\Models\NotificationsUser;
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
        $upcomingPayment = ContractPaymentTerm::with('cooperativeContract:id,cooperation_name')
            ->where('due_date', '>', now())
            ->where('status', '=', 'Belum Lunas')
            ->select('id', 'cooperative_contract_id', 'app_id', 'due_date', 'amount', 'name')
            ->orderBy('due_date', 'asc')
            ->limit(5)
            ->get();
        return $upcomingPayment;
    }

    public function getCooperations()
    {
        return ProposalSubmission::select('cooperation_area', 'latest_status')->get();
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

    public function getAllNotifications()
    {
        $loggedInUser = auth()->guard('web')->user();
        return Notification::with('users')
            ->whereHas('users', function ($query) use ($loggedInUser) {
                $query->where('user_id', $loggedInUser->id);
            })
            ->select('id', 'app_id', 'type', 'title', 'body', 'created_at')
            ->orderBy('created_at', 'desc')
            ->get()
            ->all();
    }

    public function markNotificationAsRead(string $app_id)
    {
        $notification_user = NotificationsUser::whereCuid($app_id)->first();
        $notification_user->update(['read_at' => now()]);
        return $notification_user;
    }
}
