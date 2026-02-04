<?php

namespace App\DTO\Response;

use Illuminate\Database\Eloquent\Collection;

class DetailProposalSubmissionDTO
{
    public function __construct(
        public readonly string $app_id,
        public readonly string $code,
        public readonly string $created_at,
        public readonly string $latest_status,
        public readonly string $cooperation_area,
        public readonly string $cooperation_activity,
        public readonly string $submission_response_deadline,
        public readonly string $cooperation_name,
        public readonly string $cooperation_scope,
        public readonly string $cooperation_period_in_numeric,
        public readonly string $cooperation_period_in_text,
        public readonly string $funding_type,
        public readonly ?string $cooperation_value,
        public readonly array $documents,
        public readonly ?array $draft_contract,
        public readonly ?array $attachments,
        public readonly ?string $contract_type,
        public  ?array $partners,
        public readonly array $approval_logs,
        public readonly ?object $initiator,
        public readonly ?Collection $personInCharges,
        public readonly ?Collection $approvals,
        public readonly ?string $deleted_at,
        public readonly array $pending_approvals,
        public readonly array $revision_approvals,
        public readonly ?bool $is_have_contract
    ) {}

    /**
     * Convert a single model into a DTO.
     */

    public static function fromModel(object $proposal): ?self
    {
        $proposal->partners = $proposal->personInCharges->transform(function ($pic) {
            $pic_user = $pic->loadMissing('partner');
            return (object)[
                'pic_id' => $pic_user->app_id,
                'partner_id' => $pic_user->partner->app_id,
                'pic_name' => $pic_user->name,
                'email' => $pic_user->email,
                'pic_occupation' => $pic_user->occupation,
                'pic_phone_number' => $pic_user->phone_number,
                'partner_type' => $pic_user->partner?->category,
                'partner_name' => $pic_user->partner?->name,
            ];
        })->all();

        $sortedApprovalLogs = $proposal->approvals->sortBy('created_at')->transform(function ($approval) {
            return (object)[
                'app_id' => $approval->app_id,
                'status' => $approval->status,
                'notes' => $approval->notes,
                'created_at' => $approval->created_at,
            ];
        })->values()->all();

        $proposal->approval_logs = $sortedApprovalLogs;

        $proposal_initiator = $proposal->loadMissing('users');
        $initiator = $proposal_initiator->users[0];
        $proposal->initiator = (object)[
            'app_id' => $initiator->app_id,
            'name' => $initiator->name,
            'type' => $initiator->partner?->category ?? 'Civitas',
            'occupation' => $initiator->occupation,
            'phone_number' => $initiator->phone_number,
            'email' => $initiator->email,
        ];

        $proposal->documents = $proposal->listOfDocuments->where('type', 'cooperative document')->transform(function ($document) {
            return (object)[
                'app_id' => $document->app_id,
                'name' => $document->name,
                'mime_type' => $document->mime_type,
                'size' => $document->size,
                'url' => $document->url,
                'type' => $document->type,
                'created_at' => $document->created_at,
            ];
        })->first();

        $proposal->draft_contract = $proposal->listOfDocuments->where('type', 'cooperative draft contract')->transform(function ($document) {
            return (object)[
                'app_id' => $document->app_id,
                'name' => $document->name,
                'mime_type' => $document->mime_type,
                'size' => $document->size,
                'url' => $document->url,
                'type' => $document->type,
                'created_at' => $document->created_at,
            ];
        })->first();

        $proposal->attachments = $proposal->listOfDocuments->where('type', 'cooperative attachment')->transform(function ($document) {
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

        $proposal->pending_approvals = $proposal->approvals
            ->where('status', 'Menunggu Persetujuan')
            ->sortByDesc('created_at')
            ->transform(function ($approval) {
                return (object)[
                    'app_id' => $approval->app_id,
                    'status' => $approval->status,
                    'notes' => $approval->notes,
                    'created_at' => $approval->created_at,
                ];
            })
            ->values()
            ->all();

        $proposal->revision_approvals = $proposal->approvals
            ->where('status', 'Revisi')
            ->sortByDesc('created_at')
            ->transform(function ($approval) {
                return (object)[
                    'app_id' => $approval->app_id,
                    'status' => $approval->status,
                    'notes' => $approval->notes,
                    'created_at' => $approval->created_at,
                ];
            })
            ->values()
            ->all();

        $proposal->is_have_contract = $proposal->cooperativeContract?->id !== null;

        return new self(
            $proposal->app_id,
            $proposal->code,
            $proposal->created_at,
            $proposal->latest_status,
            $proposal->cooperation_area,
            $proposal->cooperation_activity,
            $proposal->submission_response_deadline,
            $proposal->cooperation_name,
            $proposal->cooperation_scope,
            $proposal->cooperation_period_in_numeric,
            $proposal->cooperation_period_in_text,
            $proposal->funding_type,
            $proposal->cooperation_value,
            $proposal->documents,
            $proposal->draft_contract,
            $proposal->attachments,
            $proposal->contract_type,
            $proposal->partners,
            $proposal->approval_logs,
            $proposal->initiator,
            $proposal->personInCharges,
            $proposal->approvals,
            $proposal->deleted_at,
            $proposal->pending_approvals,
            $proposal->revision_approvals,
            $proposal->is_have_contract
        );
    }
}
