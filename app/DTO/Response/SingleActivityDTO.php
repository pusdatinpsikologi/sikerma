<?php

namespace App\DTO\Response;


class SingleActivityDTO
{
    public function __construct(
        public readonly string $app_id,
        public readonly string $contract_id,
        public readonly string $code,
        public readonly string $name,
        public readonly string $partner_name,
        public readonly string $partner_type,
        public readonly string $cooperative_area,
        public readonly string $cooperative_activity,
        public readonly ?string $cooperative_value,
        public readonly string $cooperation_scope,
        public readonly string $start_date,
        public readonly string $end_date,
        public readonly string $status,
        public readonly ?string $implementation_results,
        public readonly array $paymentTerms,
        public readonly string $remaining_payment,
        public readonly string $undersigned_parties_from_university,
        public readonly string $university_position,
        public readonly string $undersigned_parties_from_partner,
        public readonly string $partner_position,
        public readonly string $implementer,
        public readonly string $pic_implementer,
        public readonly array $list_of_pic,
        public readonly ?array $documents,
        public readonly ?array $work_lists,
        public readonly ?int $work_list_total,
        public readonly ?int $work_list_pending,
        public readonly ?int $work_list_done,
        public readonly ?string $reference_number,
        public readonly string $period_in_numeric,
        public readonly string $period_in_text,

    ) {}

    /**
     * Convert a single model into a DTO.
     */

    public static function fromModel(object $activity): ?self
    {
        $activity->contract_id = $activity->cooperativeContract->app_id;
        $activity->partner_name = $activity->partner->name;
        $activity->partner_type = $activity->partner->category;
        $activity->cooperative_area = $activity->cooperativeContract->cooperation_area;
        $activity->cooperation_scope = $activity->cooperativeContract->cooperation_scope;
        $activity->cooperative_activity = $activity->cooperativeContract->cooperation_activity;
        $activity->cooperative_value = $activity->cooperativeContract->cooperation_value;
        $activity->undersigned_parties_from_university = $activity->cooperativeContract->undersigned_parties_from_university;
        $activity->university_position = $activity->cooperativeContract->university_position;
        $activity->undersigned_parties_from_partner = $activity->cooperativeContract->undersigned_parties_from_partner;
        $activity->partner_position = $activity->cooperativeContract->partner_position;
        $activity->implementer = $activity->cooperativeContract->implementer;
        $activity->pic_implementer = $activity->cooperativeContract->pic_implementer;

        $activity->list_of_pic = $activity->cooperativeContract->proposalSubmission->personInCharges->transform(function ($person) {
            return (object)[
                'app_id' => $person->app_id,
                'name' => $person->name,
                'email' => $person->email,
                'occupation' => $person->occupation,
                'phone_number' => $person->phone_number,
            ];
        })->all();

        $payment_items = $activity->cooperativeContract->paymentTerms->transform(function ($payment) {
            return (object)[
                'app_id' => $payment->app_id,
                'name' => $payment->name,
                'amount' => $payment->amount,
                'due_date' => $payment->due_date,
                'status' => $payment->status,
                'proof_of_payment' => basename($payment->proof_of_payment),
                'paid_amount' => $payment->paid_amount,
                'payment_date' => $payment->payment_date,
            ];
        });
        $activity->paymentTerms = $payment_items->sortBy('due_date')->values()->all();
        $activity->remaining_payment = $payment_items->sum('amount') - $payment_items->sum('paid_amount');

        $activity->documents = $activity->documentations?->transform(function ($document) {
            return (object)[
                'app_id' => $document->app_id,
                'name' => $document->name,
                'mime_type' => $document->mime_type,
                'size' => $document->size,
                'url' => $document->url,
                'created_at' => $document->created_at,
            ];
        })->all();

        $activity->work_list_total = $activity->lists?->count();
        $activity->work_list_pending = $activity->lists?->where('status', '=', 'Belum Selesai')->count();
        $activity->work_list_done = $activity->lists?->where('status', '=', 'Selesai')->count();
        $activity->work_lists = $activity->lists?->transform(function ($list) {
            $list->loadMissing('attachments');
            $attachments = $list->attachments?->transform(function ($attachment) {
                return (object)[
                    'app_id' => $attachment->app_id,
                    'name' => $attachment->name,
                ];
            });
            return (object)[
                'app_id' => $list->app_id,
                'name' => $list->name,
                'status' => $list->status,
                'updated_at' => $list->updated_at,
                'attachments' => $attachments,
            ];
        })->all();
        $activity->implementation_results = $activity->evaluation?->implementation_results;
        $activity->reference_number = $activity->cooperativeContract?->reference_number;
        $activity->period_in_numeric = $activity->cooperativeContract?->cooperation_period_in_numeric;
        $activity->period_in_text = $activity->cooperativeContract?->cooperation_period_in_text;

        return new self(
            $activity->app_id,
            $activity->contract_id,
            $activity->code,
            $activity->name,
            $activity->partner_name,
            $activity->partner_type,
            $activity->cooperative_area,
            $activity->cooperative_activity,
            $activity->cooperative_value,
            $activity->cooperation_scope,
            $activity->start_date,
            $activity->end_date,
            $activity->status,
            $activity->implementation_results,
            $activity->paymentTerms,
            $activity->remaining_payment,
            $activity->undersigned_parties_from_university,
            $activity->university_position,
            $activity->undersigned_parties_from_partner,
            $activity->partner_position,
            $activity->implementer,
            $activity->pic_implementer,
            $activity->list_of_pic,
            $activity->documents,
            $activity->work_lists,
            $activity->work_list_total,
            $activity->work_list_pending,
            $activity->work_list_done,
            $activity->reference_number,
            $activity->period_in_numeric,
            $activity->period_in_text
        );
    }
}
