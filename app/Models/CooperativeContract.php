<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;
use Parables\Cuid\GeneratesCuid;

class CooperativeContract extends Model
{
    use HasFactory, GeneratesCuid, SoftDeletes;

    public static function cuidColumn(): string
    {
        return 'app_id';
    }

    protected $fillable = [
        'code',
        'reference_number',
        'cooperation_area',
        'cooperation_category',
        'submission_response_deadline',
        'cooperation_name',
        'cooperation_scope',
        'start_date',
        'end_date',
        'undersigned_parties',
        'cooperation_period',
        'funding_sources',
        'cooperation_value',
        'latest_status',
        'created_by',
        'updated_by',
    ];

    public function proposalSubmission(): BelongsTo
    {
        return $this->belongsTo(ProposalSubmission::class, 'proposal_submission_id');
    }

    public function approvals(): HasMany
    {
        return $this->hasMany(CooperativeContractApproval::class);
    }

    public function documents(): HasMany
    {
        return $this->hasMany(CooperativeContractDocument::class);
    }

    public function paymentTerms(): HasMany
    {
        return $this->hasMany(ContractPaymentTerm::class);
    }

    public function activities(): HasMany
    {
        return $this->hasMany(Activity::class);
    }
}
