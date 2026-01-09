<?php

namespace App\DTO\Request;

class FinalizeContractDocumentDTO
{
    public function __construct(
        public readonly string $app_id,
        public readonly string $code,
        public readonly string $initiator_name,
        public readonly string $implementer,
        public readonly string $pic_implementer,
        public readonly string $cooperation_name,
        public readonly array $final_document_version,
        public readonly ?string $reference_number,
        public readonly string $cooperation_period_in_numeric,
        public readonly string $cooperation_period_in_text,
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
    ) {}

    public static function fromRequest(array $request): self
    {
        return new self(
            $request['app_id'],
            $request['code'],
            $request['initiator_name'],
            $request['implementer'],
            $request['pic_implementer'],
            $request['cooperation_name'],
            $request['final_document_version'],
            $request['reference_number'],
            $request['cooperation_period_in_numeric'],
            $request['cooperation_period_in_text'],
            $request['start_contract'],
            $request['end_contract'],
            $request['undersigned_parties_from_university'],
            $request['university_position'],
            $request['undersigned_parties_from_partner'],
            $request['partner_position'],
            $request['partners'],
            $request['fund_type'],
            $request['cooperation_value'],
            $request['payment_terms'],
            $request['latest_status'],
        );
    }
}
