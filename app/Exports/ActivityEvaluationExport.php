<?php

namespace App\Exports;

use App\Models\Activity;
use App\Models\ActivityEvaluation;
use App\Services\UtilService;
use Maatwebsite\Excel\Concerns\FromQuery;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;
use Maatwebsite\Excel\Concerns\WithProperties;
use Maatwebsite\Excel\Concerns\WithStyles;
use Maatwebsite\Excel\Concerns\WithTitle;
use PhpOffice\PhpSpreadsheet\Worksheet\Worksheet;

class ActivityEvaluationExport implements FromQuery, WithMapping, WithHeadings, WithStyles, WithProperties, WithTitle
{
    public function __construct(
        private readonly UtilService $util
    ) {}

    /**
     * @return \Illuminate\Support\Query
     */
    public function query()
    {
        return Activity::with(['evaluation', 'cooperativeContract', 'partner'])
            ->whereHas('evaluation', function ($query) {
                $query->whereNotNull('final_result');
            })
            ->select([
                'id',
                'app_id',
                'partner_id',
                'cooperative_contract_id',
                'code',
                'name',
                'status'
            ])
            ->orderBy('id', 'desc');
    }

    /**
     * @param Activity $activity
     */
    public function map($activity): array
    {
        $implementer = $activity->cooperativeContract()->first()->implementer;
        $partner = $activity->partner?->name;
        $result = $this->util->getRatingText($activity->evaluation->final_result);


        return [
            $activity->code,
            $activity->name,
            $partner === null ? 'Civitas' : $partner,
            $implementer === null ? 'Civitas' : $partner,
            $result
        ];
    }

    public function headings(): array
    {
        return [
            'ID Kegiatan',
            'Nama Kegiatan',
            'Mitra',
            'Pelaksana',
            'Hasil Evaluasi'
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
