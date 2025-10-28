<?php

namespace App\Services;

use App\Models\ProposalSubmission;
use Illuminate\Http\Request;

class ProposalSubmissionService
{
    private $util;

    public function __construct()
    {
        $this->util = new UtilService();
    }

    public function createProposalSubmission(Request $request)
    {
        $requestPayload = $request->all();
        $newProposalSubmission = ProposalSubmission::create([
            "code" => $this->util->generateUniqueCode(),
            "cooperation_area" => $requestPayload['cooperation_area'],
            "cooperation_category" => $requestPayload['cooperation_category'],
            "submission_response_deadline" => $requestPayload['submission_response_deadline'],
            "cooperation_name" => $requestPayload['cooperation_name'],
            "cooperation_scope" => $requestPayload['cooperation_scope'],
            "cooperation_period" => $requestPayload['cooperation_period'],
            "funding_sources" => $requestPayload['funding_sources'],
            "cooperation_value" => $requestPayload['cooperation_value'],
            "documents" => $requestPayload['documents'],
            "attachments" => $requestPayload['attachments'],
            "latest_status" => $requestPayload['latest_status'],
            "created_by" => $requestPayload['created_by'],
        ]);
    }
}
