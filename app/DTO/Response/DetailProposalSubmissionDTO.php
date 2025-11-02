<?php

namespace App\DTO\Response;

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
        public readonly string $documents,
        public readonly ?string $draft_contract,
        public readonly ?array $attachment,
        public readonly ?string $contract_type,
        public readonly ?array $partners,
        public readonly array $approval_logs,
        public readonly ?object $initiator
    ) {}

    /**
     * Convert a single model into a DTO.
     */

    public static function fromModel(object $proposal): ?self
    {
        $proposal->partners = $proposal->personInCharges->transform(function ($pic) {
            return (object)[
                'app_id' => $pic->app_id,
                'name' => $pic->name,
                'email' => $pic->email,
                'occupation' => $pic->occupation,
                'phone_number' => $pic->phone_number,
                'partner_type' => $pic->partner->category,
                'partner_name' => $pic->partner->name,
            ];
        })->all();


        $proposal->approval_logs = $proposal->approvals->transform(function ($approval) {
            return (object)[
                'app_id' => $approval->app_id,
                'status' => $approval->status,
                'notes' => $approval->notes,
                'created_at' => $approval->created_at,
            ];
        })->all();

        $initiator = $proposal->users[0];
        $proposal->initiator = (object)[
            'app_id' => $initiator->app_id,
            'name' => $initiator->name,
            'type' => $initiator->partner?->category ?? 'Civitas',
            'occupation' => $initiator->occupation,
            'phone_number' => $initiator->phone_number,
            'email' => $initiator->email,
        ];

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
            $proposal->initiator
        );
    }
}
