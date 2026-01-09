<?php

namespace App\DTO\Response;

use App\Models\User;

class SingleFinalContractDTO
{
    public function __construct(
        public readonly string $app_id,
        public readonly string $code,
        public readonly string $initiator_name,
        public readonly string $initiator_email,
        public readonly string $implementer,
        public readonly string $pic_implementer,
        public readonly string $cooperation_name,
        public readonly object $final_document_version,
        public readonly ?string $reference_number,
        public readonly string $cooperation_period_in_numeric,
        public readonly string $cooperation_period_in_text,
        public readonly string $finalization_deadline,
        public readonly string $start_contract,
        public readonly string $end_contract,
        public readonly ?string $undersigned_parties_from_university,
        public readonly ?string $university_position,
        public readonly ?string $undersigned_parties_from_partner,
        public readonly ?string $partner_position,
        public readonly array $partners,
        public readonly string $fund_type,
        public readonly ?string $cooperation_value,
        public readonly array $payment_terms,
        public readonly ?string $latest_status,
        public readonly array $documents
    ) {}

    /**
     * Convert a single model into a DTO.
     */
    public static function fromModel(object $cooperativeContract): ?self
    {
        $initiator = $cooperativeContract->users()->wherePivot('status', 'original initiator')->first();
        $partners = $cooperativeContract->users()->wherePivot('status', 'executor from original initiator')->get();

        $cooperativeContract->partners = $partners->transform(function ($user) {
            return (object)[
                'app_id' => $user->app_id,
                'name' => $user->name,
                'email' => $user->email,
                'partner_name' => $user->partner->name
            ];
        })->all();

        $cooperativeContract->implementer = empty($partners) ? 'Internal' : 'Mitra';
        $cooperativeContract->pic_implementer = empty($partners) ?  $initiator->name : $cooperativeContract->partners[0]->name;


        $cooperativeContract->documents = $cooperativeContract->documents->transform(function ($document) {
            $uploader = User::whereEmail($document->created_by)->first();
            return (object)[
                'app_id' => $document->app_id,
                'status' => $document->status,
                'name' => $document->name,
                'version_name' => $document->version_name,
                'url' => $document->url,
                'notes' => $document->notes,
                'created_at' => $document->created_at,
                'created_by' => $uploader?->name,
                'email' => $uploader?->email,
            ];
        })->all();

        $cooperativeContract->final_document_version = array_find($cooperativeContract->documents, function ($document) {
            return $document->status === 'Final';
        });

        $cooperativeContract->payment_terms = $cooperativeContract->paymentTerms()->get()->transform(function ($payment) {
            return (object)[
                'app_id' => $payment->app_id,
                'amount' => $payment->amount,
                'due_date' => $payment->due_date,
            ];
        })->all();

        $cooperativeContract->initiator_name = $initiator->name;
        $cooperativeContract->initiator_email = $initiator->email;
        return new self(
            $cooperativeContract->app_id,
            $cooperativeContract->code,
            $cooperativeContract->initiator_name,
            $cooperativeContract->initiator_email,
            $cooperativeContract->implementer,
            $cooperativeContract->pic_implementer,
            $cooperativeContract->cooperation_name,
            $cooperativeContract->final_document_version,
            $cooperativeContract->reference_number,
            $cooperativeContract->cooperation_period_in_numeric,
            $cooperativeContract->cooperation_period_in_text,
            $cooperativeContract->finalization_deadline,
            $cooperativeContract->start_date,
            $cooperativeContract->end_date,
            $cooperativeContract->undersigned_parties_from_university,
            $cooperativeContract->university_position,
            $cooperativeContract->undersigned_parties_from_partner,
            $cooperativeContract->partner_position,
            $cooperativeContract->partners,
            $cooperativeContract->funding_type,
            $cooperativeContract->cooperation_value,
            $cooperativeContract->payment_terms,
            $cooperativeContract->latest_status,
            $cooperativeContract->documents,
        );
    }
}
