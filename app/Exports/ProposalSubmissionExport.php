<?php

namespace App\Exports;

use App\Models\ProposalSubmission;
use App\Services\UtilService;
use Maatwebsite\Excel\Concerns\FromQuery;
use Maatwebsite\Excel\Concerns\WithHeadings;
use Maatwebsite\Excel\Concerns\WithMapping;
use Maatwebsite\Excel\Concerns\WithProperties;
use Maatwebsite\Excel\Concerns\WithStyles;
use Maatwebsite\Excel\Concerns\WithTitle;
use PhpOffice\PhpSpreadsheet\Worksheet\Worksheet;

class ProposalSubmissionExport implements FromQuery, WithMapping, WithHeadings, WithStyles, WithProperties, WithTitle
{

    public function __construct(
        private readonly UtilService $util
    ) {}

    /**
     * @return \Illuminate\Support\Query
     */
    public function query()
    {
        $loggedInUser = auth()->guard('web')->user();
        $role = $loggedInUser->roles->first()?->name;
        return ProposalSubmission::with([
            'users:id,app_id,partner_id,name,email,occupation,phone_number',
            'personInCharges',
            'listOfDocuments',
            'approvals:id,app_id,status,notes,created_at,proposal_submission_id'
        ])
            ->when($role, function ($query) use ($role) {
                if ($role === 'inisiator_eksekutor' || $role === 'eksekutor') {
                    $query->whereHas('users', function ($query) {
                        $query->where('users.id', auth()->guard('web')->user()->id);
                    });
                }
            })
            ->withTrashed()
            ->select(
                'id',
                'app_id',
                'code',
                'created_at',
                'cooperation_name',
                'cooperation_area',
                'cooperation_activity',
                'submission_response_deadline',
                'latest_status',
                'cooperation_value',
                'cooperation_period_in_numeric',
                'cooperation_period_in_text',
                'funding_type',
            )
            ->orderBy('id', 'asc');
    }

    /**
     * @param ProposalSubmission $proposalSubmission
     */
    public function map($proposal): array
    {
        $initiator = $proposal->users()->wherePivot('status', 'original initiator')->first();
        $executor = $proposal->users()->wherePivot('status', 'executor from original initiator')->first();
        $partner_name = $executor?->partner === null ? 'Civitas' : $executor?->partner->name;
        $period = $proposal->cooperation_period_in_numeric . ' ' . $proposal->cooperation_period_in_text;

        return [
            $proposal->code,
            $proposal->latest_status,
            $this->util->formatDate($proposal->created_at),
            $proposal->cooperation_name,
            $initiator->name,
            $partner_name,
            $proposal->cooperation_area,
            $proposal->cooperation_activity,
            $period,
            $proposal->funding_type,
            $this->util->formatCurrency($proposal->cooperation_value),
        ];
    }

    public function headings(): array
    {
        return [
            'ID Pengajuan',
            'Status',
            'Tanggal Pengajuan',
            'Perihal Kerjasama',
            'Inisiator',
            'Mitra',
            'Area Kerjasama',
            'Aktivitas',
            'Periode Kerjasama',
            'Jenis Pendanaan',
            'Nilai Kerjasama',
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
            'title' => 'Pengajuan Usulan Kerjasama',
        ];
    }

    public function title(): string
    {
        return 'Pengajuan Usulan Kerjasama';
    }
}
