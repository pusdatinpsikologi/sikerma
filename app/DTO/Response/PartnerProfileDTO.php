<?php

namespace App\DTO\Response;


class PartnerProfileDTO
{
    public function __construct(
        public readonly string $app_id,
        public readonly string $category,
        public readonly string $name,
        public readonly string $address,
        public readonly string $pic_name,
        public readonly string $email,
        public readonly ?string $occupation,
        public readonly ?string $phone_number,
        public readonly bool $is_verified,
        public readonly ?string $logo,
        public readonly ?array $metadata,
        public readonly ?array $attachments
    ) {}

    /**
     * Convert a single model into a DTO.
     */
    public static function fromModel(object $user): ?self
    {
        $partner = $user->partner;
        if ($partner->category === 'Individu') {
            if ($partner->metadata) {
                $partner->metadata = (object)[
                    'nik' => $partner->metadata['nik'],
                    'dasar_bertindak' => $partner->metadata['dasar_bertindak'],
                ];
            }
        }

        if ($partner->category === 'PT (Perseroan Terbatas)') {
            if (!$partner->metadata) {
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
            if (!$partner->metadata) {
                $partner->metadata = (object)[
                    'nama_pejabat_penandatangan' => $partner->metadata['nama_pejabat_penandatangan'],
                ];
            }
        }

        $partner->logo = $partner->logo !== null ? basename($partner->logo) : null;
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
            $partner->category,
            $partner->name,
            $partner->address,
            $user->name,
            $user->email,
            $user->occupation,
            $user->phone_number,
            $partner->is_verified,
            $partner->logo,
            $partner->metadata,
            $partner->attachments
        );
    }
}
