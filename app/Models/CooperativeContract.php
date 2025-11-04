<?php

namespace App\Models;

use Carbon\Carbon;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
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

    protected function finalizationDeadline(): Attribute
    {
        return Attribute::make(
            get: fn($value) => Carbon::parse($value)
                ->setTimezone('Asia/Jakarta')
                ->format('d/m/Y'),
        );
    }


    protected $fillable = [
        'code',
        'reference_number',
        'cooperation_area',
        'cooperation_activity',
        'finalization_deadline',
        'cooperation_name',
        'cooperation_scope',
        'cooperation_period_in_numeric',
        'cooperation_period_in_text',
        'start_date',
        'end_date',
        'undersigned_parties_from_university',
        'university_position',
        'undersigned_parties_from_partner',
        'partner_position',
        'latest_draft_contract',
        'contract_type',
        'funding_type',
        'cooperation_value',
        'implementer',
        'pic_implementer',
        'latest_status',
        'created_by',
        'updated_by',
    ];

    public function proposalSubmission(): BelongsTo
    {
        return $this->belongsTo(ProposalSubmission::class, 'proposal_submission_id');
    }

    public function users(): BelongsToMany
    {
        return $this->belongsToMany(User::class, 'cooperative_contract_accounts')
            ->using(CooperativeContractAccount::class)
            ->withPivot('status')
            ->withTimestamps();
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
