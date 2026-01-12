<?php

namespace App\Exports;

use App\Models\Activity;
use App\Services\UtilService;
use Maatwebsite\Excel\Concerns\FromQuery;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;
use Maatwebsite\Excel\Concerns\WithProperties;
use Maatwebsite\Excel\Concerns\WithStyles;
use Maatwebsite\Excel\Concerns\WithTitle;
use PhpOffice\PhpSpreadsheet\Worksheet\Worksheet;

class ActivityExport implements FromQuery, WithMapping, WithHeadings, WithStyles, WithProperties, WithTitle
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

        return Activity::with(['users', 'cooperativeContract', 'partner'])
            ->when($role, function ($query) use ($role) {
                if ($role === 'inisiator_eksekutor' || $role === 'eksekutor') {
                    $query->whereHas('users', function ($query) {
                        $query->where('users.id', auth()->guard('web')->user()->id);
                    });
                }
            })
            ->select([
                'id',
                'app_id',
                'cooperative_contract_id',
                'partner_id',
                'code',
                'name',
                'start_date',
                'end_date',
                'status'
            ])->orderBy('id', 'desc');
    }

    /**
     * @param Activity $activity
     */
    public function map($activity): array
    {
        $implementer = $activity->cooperativeContract()->first()->implementer;
        $partner = $activity->partner->name;
        return [
            $activity->code,
            $activity->status,
            $activity->name,
            $this->util->formatDate($activity->start_date),
            $this->util->formatDate($activity->end_date),
            $partner,
            $implementer,
        ];
    }

    public function headings(): array
    {
        return [
            'ID Kegiatan',
            'Status',
            'Nama Kegiatan',
            'Mulai Kegiatan',
            'Selesai Kegiatan',
            'Mitra',
            'Pelaksana'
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
            'title' => 'Kegiatan',
        ];
    }

    public function title(): string
    {
        return 'Kegiatan';
    }
}
