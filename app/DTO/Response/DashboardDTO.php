<?php

namespace App\DTO\Response;


class DashboardDTO
{
    public function __construct() {}

    public static function fromCollection(array $dashboard): ?array
    {
        $one_year_revenue_chart = $dashboard['one_year_revenue']->transform(function ($revenue) {
            return (object)[
                'name' => $revenue["month"],
                'value' => $revenue["total_amount"],
            ];
        });

        $upcoming_payment = $dashboard['upcoming_payment']->transform(function ($payment) {
            $payment->cooperativeContract->loadMissing('users');
            $pic = $payment->cooperativeContract->users()->wherePivot('status', 'executor from original initiator')->first();
            $pic->loadMissing('partner');
            return (object)[
                'app_id' => $payment->app_id,
                'termin' => $payment->name,
                'due_date' => $payment->due_date,
                'amount' => $payment->amount,
                'contract_name' => $payment->cooperativeContract->cooperation_name,
                'partner_name' => $pic->partner->name
            ];
        });

        $cooperations = $dashboard['cooperations'];
        $partners = $dashboard['partners'];
        $contracts = $dashboard['contracts'];
        $activities = $dashboard['activities'];

        return [
            'year_of_income' => now()->year,
            'total_revenue_for_the_year' => $one_year_revenue_chart->sum('value'),
            'one_year_revenue_chart' => $one_year_revenue_chart->toArray(),
            'upcoming_payment' => $upcoming_payment,
            'cooperations' => (object)[
                'total' => $cooperations->count(),
                'chart' => [
                    (object)[
                        'name' => 'Akademik',
                        'value' => $cooperations->where('cooperation_area', 'Akademik')->count(),
                    ],
                    (object)[
                        'name' => 'Non Akademik',
                        'value' => $cooperations->where('cooperation_area', 'Non Akademik')->count(),
                    ]
                ]
            ],
            'partners' => (object)[
                'total' => $partners->count(),
                'chart' => [
                    (object)[
                        'name' => 'Institusi Pendidikan',
                        'value' => $partners->where('category', 'Institusi Pendidikan')->count(),
                    ],
                    (object)[
                        'name' => 'Pemerintah',
                        'value' => $partners->where('category', 'Pemerintah')->count(),
                    ],
                    (object)[
                        'name' => 'BUMN',
                        'value' => $partners->where('category', 'BUMN')->count(),
                    ],
                    (object)[
                        'name' => 'Swasta',
                        'value' => $partners->where('category', 'Swasta')->count(),
                    ],
                    (object)[
                        'name' => 'Individu',
                        'value' => $partners->where('category', 'Individu')->count(),
                    ],
                ]
            ],
            'cooperation_status' => (object)[
                'total' => $cooperations->count(),
                'Menunggu_Persetujuan' => $cooperations->where('latest_status', 'Menunggu Persetujuan')->count(),
                'Disetujui' => $cooperations->where('latest_status', 'Disetujui')->count(),
                'Revisi' => $cooperations->where('latest_status', 'Revisi')->count(),
                'Ditolak' => $cooperations->where('latest_status', 'Ditolak')->count(),
                'Dibatalkan' => $cooperations->where('latest_status', 'Dibatalkan')->count(),
            ],
            'contract_status' => (object)[
                'total' => $contracts->count(),
                'Review' => $contracts->where('latest_status', 'Review')->count(),
                'Final' => $contracts->where('latest_status', 'Final')->count(),
                'Aktif' => $contracts->where('latest_status', 'Aktif')->count(),
                'Hampir_Berakhir' => $contracts->where('latest_status', 'Hampir Berakhir')->count(),
                'Dibatalkan' => $contracts->where('latest_status', 'Dibatalkan')->count(),
            ],
            'activity_status' => (object)[
                'total' => $activities->count(),
                'Belum_Dimulai' => $activities->where('status', 'Belum Dimulai')->count(),
                'Berlangsung' => $activities->where('status', 'Berlangsung')->count(),
                'Selesai' => $activities->where('status', 'Selesai')->count(),
                'Terlambat' => $activities->where('status', 'Terlambat')->count(),
            ],
        ];
    }
}
