<?php

namespace App\Exports;

use App\Models\Activity;
use App\Models\ContractPaymentTerm;
use App\Services\UtilService;
use Maatwebsite\Excel\Concerns\FromQuery;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;
use Maatwebsite\Excel\Concerns\WithProperties;
use Maatwebsite\Excel\Concerns\WithStyles;
use Maatwebsite\Excel\Concerns\WithTitle;
use PhpOffice\PhpSpreadsheet\Worksheet\Worksheet;

class ActivityPaymentExport implements FromQuery, WithMapping, WithHeadings, WithStyles, WithProperties, WithTitle
{
    public function __construct(
        private readonly UtilService $util
    ) {}

    /**
     * @return \Illuminate\Support\Query
     */
    public function query()
    {
        $loggedInUser =  auth()->guard('web')->user();
        $role = $loggedInUser->roles->first()?->name;

        return ContractPaymentTerm::with([
            'cooperativeContract',
            'cooperativeContract.users',
            'cooperativeContract.activities.partner',
        ])
            ->when($role, function ($query) use ($role) {
                if ($role === 'inisiator_eksekutor' || $role === 'eksekutor') {
                    $query->whereHas('cooperativeContract.users', function ($query) {
                        $query->where('users.id', auth()->guard('web')->user()->id);
                    });
                }
            })
            ->select([
                'id',
                'app_id',
                'cooperative_contract_id',
                'code',
                'name',
                'due_date',
                'status'
            ])
            ->orderBy('id', 'asc');
    }

    /**
     * @param ContractPaymentTerm $payment
     */
    public function map($payment): array
    {
        $activity = $payment->cooperativeContract->activities->first();
        $contract = $payment->cooperativeContract->first();
        $pic = $contract->users()->wherePivot('status', 'executor from original initiator')->first()->name;
        $partner = $activity->partner->name;
        return [
            $payment->code,
            $payment->name,
            $this->util->formatDate($payment->due_date),
            $payment->status,
            $activity->code,
            $activity->name,
            $partner,
            $pic,
        ];
    }

    public function headings(): array
    {
        return [
            'ID Tagihan',
            'Termin',
            'Jatuh Tempo',
            'Status',
            'ID Kegiatan',
            'Kegiatan',
            'Mitra',
            'PIC Mitra'
        ];
    }

    public function styles(Worksheet $sheet)
    {
        return [
            // Style the first row as bold text.
            1 => ['font' => ['bold' => true]],
        ];
    }

    public function properties(): array
    {
        return [
            'title' => 'Pembayaran Kegiatan',
        ];
    }

    public function title(): string
    {
        return 'Pembayaran Kegiatan';
    }
}
