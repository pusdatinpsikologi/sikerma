<?php

namespace App\DTO\Response;

use App\Models\User;
use Illuminate\Database\Eloquent\Collection;

class ListProposalSubmissionDTO
{
    public function __construct(
        public readonly string $app_id,
        public readonly string $code,
        public readonly string $created_at,
        public readonly string $cooperation_name,
        public ?array $partners,
        public readonly string $cooperation_area,
        public readonly string $cooperation_activity,
        public readonly string $submission_response_deadline,
        public readonly string $latest_status,
        public readonly ?Collection $personInCharges,
        public readonly array $approvals,
        public readonly int $approval_pending_count,
        public readonly int $approval_revision_count,
        public readonly string $initiator
    ) {}

    /**
     * Convert a single model into a DTO.
     */

    public static function fromModel(object $proposal): ?self
    {
        return new self(
            $proposal->app_id,
            $proposal->code,
            $proposal->created_at,
            $proposal->cooperation_name,
            $proposal->partners,
            $proposal->cooperation_area,
            $proposal->cooperation_activity,
            $proposal->submission_response_deadline,
            $proposal->latest_status,
            $proposal->personInCharges,
            $proposal->approvals,
            $proposal->approval_pending_count,
            $proposal->approval_revision_count,
            $proposal->initiator
        );
    }

    /**
     * Convert an array of models into DTOs.
     *
     * @param array $partners
     * @return self[]
     */
    public static function fromCollection(array $proposals): ?array
    {

        return array_map(function ($proposal) {
            $user = User::with('partner')->where('email', $proposal->created_by)->first();
            $proposal->initiator = $user->partner === null ? 'Civitas' : $user->partner->name;

            $partners = $proposal->personInCharges->transform(function ($pic) {
                return (object)[
                    'app_id' => $pic->app_id,
                    'name' => $pic->name,
                    'email' => $pic->email,
                    'occupation' => $pic->occupation,
                    'phone_number' => $pic->phone_number,
                ];
            });

            $proposal->approval_pending_count = $proposal->approvals->where('status', 'Menunggu Persetujuan')->count();
            $proposal->approval_revision_count = $proposal->approvals->where('status', 'Revisi')->count();
            $proposal->approvals = $proposal->approvals->transform(function ($approval) {
                return (object)[
                    'app_id' => $approval->app_id,
                    'status' => $approval->status,
                    'notes' => $approval->notes,
                    'created_at' => $approval->created_at,
                ];
            })->all();
            $proposal->partners = $partners->all();
            return self::fromModel($proposal);
        }, $proposals);
    }
}
