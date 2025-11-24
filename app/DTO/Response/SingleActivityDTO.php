<?php

namespace App\DTO\Response;


class SingleActivityDTO
{
    public function __construct(
        public readonly string $app_id,
        public readonly string $code,
        public readonly string $name,
        public readonly string $partner_name,
        public readonly string $partner_type,
        public readonly string $cooperative_area,
        public readonly string $cooperative_activity,
        public readonly string $cooperative_value,
        public readonly string $start_date,
        public readonly string $end_date,
        public readonly string $status,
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

    ) {}

    /**
     * Convert a single model into a DTO.
     */

    public static function fromModel(object $activity): ?self
    {
        $activity->partner_name = $activity->partner->name;
        $activity->partner_type = $activity->partner->category;
        $activity->cooperative_area = $activity->cooperativeContract->cooperation_area;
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
                'proof_of_payment' => $payment->proof_of_payment,
                'paid_amount' => $payment->paid_amount,
            ];
        });
        $activity->paymentTerms = $payment_items->sortBy('due_date')->values()->all();
        $activity->remaining_payment = $payment_items->sum('amount') - $payment_items->sum('paid_amount');

        $activity->documents = $activity->documentations?->transform(function ($document) {
            return (object)[
                'app_id' => $document->app_id,
                'file_name' => $document->file_name,
                'mime_type' => $document->mime_type,
                'size' => $document->size,
                'url' => $document->url,
                'created_at' => $document->created_at,
            ];
        })->all();


        $activity->work_lists = $activity->lists?->transform(function ($list) {
            return (object)[
                'app_id' => $list->app_id,
                'name' => $list->name,
                'status' => $list->status,
                'updated_at' => $list->updated_at,
            ];
        })->all();

        return new self(
            $activity->app_id,
            $activity->code,
            $activity->name,
            $activity->partner_name,
            $activity->partner_type,
            $activity->cooperative_area,
            $activity->cooperative_activity,
            $activity->cooperative_value,
            $activity->start_date,
            $activity->end_date,
            $activity->status,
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
        );
    }
}
