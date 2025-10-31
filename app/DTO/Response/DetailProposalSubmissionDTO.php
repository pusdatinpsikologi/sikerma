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
        public readonly string $partner_type,
        public readonly string $partner_name,
        public readonly string $pic_name,
        public readonly string $pic_occupation,
        public readonly string $pic_phone_number,
        public readonly string $email,
        public readonly array $approval_logs
    ) {}

    /**
     * Convert a single model into a DTO.
     */

    public static function fromModel(object $proposal): ?self
    {
        $partner = $proposal->user->partner;
        $pic = $proposal->user;
        $approval = $proposal->approvals;

        $proposal->partner_type = $partner->category;
        $proposal->partner_name = $partner->name;
        $proposal->pic_name = $pic->name;
        $proposal->pic_occupation = $pic->occupation;
        $proposal->email = $pic->email;
        $proposal->pic_phone_number = $pic->phone_number;
        $proposal->approvals = $approval;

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
            $proposal->contract_type,
            $proposal->attachments,
            $proposal->partner_type,
            $proposal->partner_name,
            $proposal->pic_name,
            $proposal->pic_occupation,
            $proposal->pic_phone_number,
            $proposal->email,
            $proposal->approval_logs
        );
    }
}
