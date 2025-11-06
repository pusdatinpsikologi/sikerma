<?php

namespace App\DTO\Response;


class SingleActivityDTO
{
    public function __construct(
        public readonly string $app_id,
        public readonly string $code,
        public readonly string $name,
        public readonly string $start_date,
        public readonly string $end_date,
        public readonly string $status,
        public readonly array $paymentTerms,
        public readonly ?array $documents,
        public readonly ?array $work_lists,

    ) {}

    /**
     * Convert a single model into a DTO.
     */

    public static function fromModel(object $activity): ?self
    {
        $activity->paymentTerms = $activity->cooperativeContract->paymentTerms->transform(function ($payment) {
            return (object)[
                'app_id' => $payment->app_id,
                'name' => $payment->name,
                'amount' => $payment->amount,
                'due_date' => $payment->due_date,
                'status' => $payment->status,
                'proof_of_payment' => $payment->proof_of_payment,
            ];
        })->all();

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
            $activity->start_date,
            $activity->end_date,
            $activity->status,
            $activity->paymentTerms,
            $activity->documents,
            $activity->work_lists,
        );
    }
}
