<?php

namespace App\Exports;

use App\Models\CooperativeContract;
use App\Services\UtilService;
use Maatwebsite\Excel\Concerns\FromQuery;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;
use Maatwebsite\Excel\Concerns\WithProperties;
use Maatwebsite\Excel\Concerns\WithStyles;
use Maatwebsite\Excel\Concerns\WithTitle;
use PhpOffice\PhpSpreadsheet\Worksheet\Worksheet;

class CooperativeContractExport implements FromQuery, WithMapping, WithHeadings, WithStyles, WithProperties, WithTitle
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

        return CooperativeContract::with(['users'])
            ->select([
                'id',
                'app_id',
                'code',
                'reference_number',
                'contract_type',
                'cooperation_name',
                'cooperation_area',
                'cooperation_value',
                'cooperation_activity',
                'funding_type',
                'cooperation_period_in_numeric',
                'cooperation_period_in_text',
                'latest_status',
                'start_date',
                'end_date',
            ])
            ->when($role, function ($query) use ($role) {
                if ($role === 'inisiator_eksekutor' || $role === 'eksekutor') {
                    $query->whereHas('users', function ($query) {
                        $query->where('users.id', auth()->guard('web')->user()->id);
                    });
                }
            })
            ->orderBy('created_at', 'desc');
    }

    /**
     * @param CooperativeContract $cooperativeContract
     */
    public function map($contract): array
    {
        $executor = $contract->users()->wherePivot('status', 'executor from original initiator')->first();
        $partner_name = $executor?->partner === null ? 'Civitas' : $executor?->partner->name;
        $period = $contract->cooperation_period_in_numeric . ' ' . $contract->cooperation_period_in_text;

        return [
            $contract->code,
            $contract->latest_status,
            $contract->reference_number,
            $contract->contract_type,
            $contract->cooperation_name,
            $partner_name,
            $contract->cooperation_area,
            $contract->cooperation_activity,
            $contract->funding_type,
            $this->util->formatCurrency($contract->cooperation_value),
            $period,
            $this->util->formatDate($contract->start_date),
            $this->util->formatDate($contract->end_date),
        ];
    }

    public function headings(): array
    {
        return [
            'ID Perjanjian',
            'Status',
            'Nomor Perjanjian',
            'Jenis Perjanjian',
            'Judul Perjanjian',
            'Mitra',
            'Area Kerjasama',
            'Aktivitas',
            'Jenis Pendanaan',
            'Nilai Kerjasama',
            'Periode Kerjasama',
            'Mulai Perjanjian',
            'Selesai Perjanjian',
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
            'title' => 'Perjanjian Kerjasama',
        ];
    }

    public function title(): string
    {
        return 'Perjanjian Kerjasama';
    }
}
