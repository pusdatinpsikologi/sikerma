<?php

namespace App\DTO\Response;

class CooperativeContractReviewDTO
{
    public function __construct(
        public readonly string $app_id,
        public readonly string $code,
        public readonly string $initiator_name,
        public readonly string $initiator_email,
        public readonly string $cooperation_name,
        public readonly string $partner_name,
        public readonly string $finalization_deadline,
        public readonly ?array $documents
    ) {}

    public static function fromModel(object $proposal): ?self
    {
        $initiator = $proposal->users()->wherePivot('status', 'original initiator')->first();
        $partner = $proposal->users()->wherePivot('status', 'executor from original initiator')->first();
        $mapped_documents = array_map(function ($document) {
            return (object)[
                'app_id' => $document->app_id,
                'status' => $document->status,
                'file_name' => $document->file_name,
                'version_name' => $document->version_name,
                'url' => $document->url,
                'notes' => $document->notes,
                'created_at' => $document->created_at,
            ];
        }, $proposal->documents->all());

        $proposal->initiator_name = $initiator->name;
        $proposal->initiator_email = $initiator->email;
        $proposal->partner_name = $partner->name;
        $proposal->documents = $mapped_documents;

        return new self(
            $proposal->app_id,
            $proposal->code,
            $proposal->initiator_name,
            $proposal->initiator_email,
            $proposal->cooperation_name,
            $proposal->partner_name,
            $proposal->finalization_deadline,
            $proposal->documents,
        );
    }
}
