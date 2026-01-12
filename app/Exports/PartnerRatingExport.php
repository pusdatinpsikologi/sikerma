<?php

namespace App\Exports;

use App\Models\Partner;
use Maatwebsite\Excel\Concerns\FromQuery;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;
use Maatwebsite\Excel\Concerns\WithProperties;
use Maatwebsite\Excel\Concerns\WithStyles;
use Maatwebsite\Excel\Concerns\WithTitle;
use PhpOffice\PhpSpreadsheet\Worksheet\Worksheet;

class PartnerRatingExport implements FromQuery, WithMapping, WithHeadings, WithStyles, WithProperties, WithTitle
{
    /**
     * @return \Illuminate\Support\Query
     */
    public function query()
    {
        return Partner::with('activities')
            ->whereNotNull('rating')
            ->select(
                'id',
                'app_id',
                'code',
                'name',
                'category',
                'address',
                'rating_description',
            )
            ->orderBy('id', 'asc');
    }

    /**
     * @param Partner $partner
     */
    public function map($partner): array
    {
        return [
            $partner->code,
            $partner->name,
            $partner->category,
            $partner->address,
            $partner->activities->count(),
            $partner->rating_description,
        ];
    }

    public function headings(): array
    {
        return [
            'ID Mitra',
            'Mitra',
            'Jenis Mitra',
            'Alamat',
            'Jumlah Kegiatan',
            'Penilaian'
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
            'title' => 'Nilai Mitra',
        ];
    }

    public function title(): string
    {
        return 'Nilai Mitra';
    }
}
