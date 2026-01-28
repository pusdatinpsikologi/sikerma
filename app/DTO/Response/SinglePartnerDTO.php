<?php

namespace App\DTO\Response;

class SinglePartnerDTO
{
    public function __construct(
        public readonly string $app_id,
        public readonly string $code,
        public readonly string $name,
        public readonly string $category,
        public readonly ?string $address,
        public readonly array $pic,
        public readonly array $activity,
        public readonly int $total_activity,
        public readonly int $ongoing_activity,
        public readonly int $completed_activity,
        public readonly ?string $rating,
        public readonly ?string $logo,
        public readonly ?bool $is_verified,
        public readonly ?array $metadata,
        public readonly ?array $attachments
    ) {}

    /**
     * Convert a single model into a DTO.
     */

    public static function fromModel(object $partner): ?self
    {
        $partner->pic = $partner->users->transform(function ($user) {
            return (object)[
                'app_id' => $user->app_id,
                'name' => $user->name,
                'email' => $user->email,
                'occupation' => $user->occupation,
                'phone_number' => $user->phone_number,
            ];
        })->all();

        $partner->activity = $partner->activities->transform(function ($activity) {
            $cooperativeContract = $activity->cooperativeContract;
            return (object)[
                'app_id' => $activity->app_id,
                'code' => $activity->code,
                'contract_type' => $cooperativeContract->contract_type,
                'reference_number' => $cooperativeContract->reference_number,
                'cooperation_name' => $activity->name,
                'final_result' => (float) $activity?->evaluation?->final_result,
                'status' => $activity->status,
                'start_date' => $activity->start_date,
                'end_date' => $activity->end_date,
                'work_list_done' => $activity->lists->where('status', 'Selesai')->count(),
                'work_list_pending' => $activity->lists->where('status', 'Belum Selesai')->count(),
                'work_list_total' => $activity->lists->count(),
            ];
        })->all();

        if ($partner->category === 'Individu') {
            if ($partner->metadata) {
                $partner->metadata = (object)[
                    'nik' => $partner->metadata['nik'],
                    'dasar_bertindak' => $partner->metadata['dasar_bertindak'],
                ];
            }
        }

        if ($partner->category === 'PT (Perseroan Terbatas)') {
            if ($partner->metadata) {
                $partner->metadata = (object)[
                    'nama_direktur_atau_pejabat' => $partner->metadata['nama_direktur_atau_pejabat'],
                    'dasar_kewenangan_bertindak' => $partner->metadata['dasar_kewenangan_bertindak'],
                    'nama_notaris_akta_pendirian' => $partner->metadata['nama_notaris_akta_pendirian'],
                    'kedudukan_pendirian' => $partner->metadata['kedudukan_pendirian'],
                    'nomor_akta_pendirian' => $partner->metadata['nomor_akta_pendirian'],
                    'tanggal_akta_pendirian' => $partner->metadata['tanggal_akta_pendirian'],
                    'nomor_sk_ahu' => $partner->metadata['nomor_sk_ahu'],
                    'tanggal_sk_ahu' => $partner->metadata['tanggal_sk_ahu'],
                    'nama_notaris_akta_perubahan' => $partner->metadata['nama_notaris_akta_perubahan'],
                    'kedudukan_perubahan' => $partner->metadata['kedudukan_perubahan'],
                    'nomor_akta_perubahan' => $partner->metadata['nomor_akta_perubahan'],
                    'tanggal_akta_perubahan' => $partner->metadata['tanggal_akta_perubahan'],
                    'nomor_sk_ahu_pengesahan' => $partner->metadata['nomor_sk_ahu_pengesahan'],
                    'tanggal_sk_ahu_pengesahan' => $partner->metadata['tanggal_sk_ahu_pengesahan'],
                    'pejabat_bertindak' => $partner->metadata['pejabat_bertindak'],
                ];
            }
        }

        if ($partner->category === 'Universitas/Perguruan Tinggi') {
            if ($partner->metadata) {
                $partner->metadata = (object)[
                    'nama_institusi' => $partner->metadata['nama_institusi'],
                    'nama_pejabat' => $partner->metadata['nama_pejabat'],
                    'dasar_kewenangan_bertindak' => $partner->metadata['dasar_kewenangan_bertindak'],
                    'dasar_hukum_pendirian' => $partner->metadata['dasar_hukum_pendirian'],
                ];
            }
        }

        if ($partner->category === 'Kementerian/Lembaga Pemerintah') {
            if ($partner->metadata) {
                $partner->metadata = (object)[
                    'nama_institusi' => $partner->metadata['nama_institusi'],
                    'nama_pejabat_penandatangan' => $partner->metadata['nama_pejabat_penandatangan'],
                    'dasar_kewenangan_bertindak' => $partner->metadata['dasar_kewenangan_bertindak'],
                    'dasar_pembentukan_kl' => $partner->metadata['dasar_pembentukan_kl'],
                ];
            }
        }

        if ($partner->category === 'Yayasan') {
            if ($partner->metadata) {
                $partner->metadata = (object)[
                    'nama_yayasan' => $partner->metadata['nama_yayasan'],
                    'nama_pengurus_yayasan' => $partner->metadata['nama_pengurus_yayasan'],
                    'nomor_akta_pendirian' => $partner->metadata['nomor_akta_pendirian'],
                    'tanggal_akta_pendirian' => $partner->metadata['tanggal_akta_pendirian'],
                    'nomor_sk_ahu_pengesahan' => $partner->metadata['nomor_sk_ahu_pengesahan'],
                    'tanggal_sk_ahu_pengesahan' => $partner->metadata['tanggal_sk_ahu_pengesahan'],
                    'nomor_akta_perubahan' => $partner->metadata['nomor_akta_perubahan'],
                    'tanggal_akta_perubahan' => $partner->metadata['tanggal_akta_perubahan'],
                ];
            }
        }

        if ($partner->category === 'NGO/BUMN/Asing') {
            if ($partner->metadata) {
                $partner->metadata = (object)[
                    'nama_pejabat_penandatangan' => $partner->metadata['nama_pejabat_penandatangan'],
                ];
            }
        }

        $partner->attachments = $partner->listOfDocuments->where('type', 'attachment')->transform(function ($document) {
            return (object)[
                'app_id' => $document->app_id,
                'name' => $document->name,
                'mime_type' => $document->mime_type,
                'size' => $document->size,
                'url' => $document->url,
                'type' => $document->type,
                'created_at' => $document->created_at,
                'file' => (object) [
                    'name' => $document->name,
                ]
            ];
        })->values()
            ->all();

        return new self(
            $partner->app_id,
            $partner->code,
            $partner->name,
            $partner->category,
            $partner->address,
            $partner->pic,
            $partner->activity,
            $partner->activities->count(),
            $partner->activities->where('status', 'Berlangsung')->count(),
            $partner->activities->where('status', 'Selesai')->count(),
            $partner->rating,
            $partner->logo,
            $partner->is_verified,
            $partner->metadata,
            $partner->attachments
        );
    }
}
