<?php

namespace App\Models;

use Carbon\Carbon;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Database\Eloquent\SoftDeletes;
use Parables\Cuid\GeneratesCuid;

class ProposalSubmission extends Model
{
    use HasFactory, GeneratesCuid, SoftDeletes;

    public static function cuidColumn(): string
    {
        return 'app_id';
    }

    protected function createdAt(): Attribute
    {
        return Attribute::make(
            get: fn($value) => Carbon::parse($value)
                ->setTimezone('Asia/Jakarta')
                ->format('d/m/Y H:i:s'),
        );
    }

    protected function submissionResponseDeadline(): Attribute
    {
        return Attribute::make(
            get: fn($value) => Carbon::parse($value)
                ->setTimezone('Asia/Jakarta')
                ->format('d/m/Y'),
        );
    }

    protected $fillable = [
        'code',
        'cooperation_area',
        'cooperation_activity',
        'submission_response_deadline',
        'cooperation_name',
        'cooperation_scope',
        'cooperation_period_in_numeric',
        'cooperation_period_in_text',
        'funding_type',
        'cooperation_value',
        'documents',
        'draft_contract',
        'contract_type',
        'attachments',
        'latest_status',
        'created_by',
        'updated_by',
    ];

    public function user(): BelongsTo
    {
        return $this->belongsTo(User::class, 'user_id');
    }

    public function approvals(): HasMany
    {
        return $this->hasMany(ProposalSubmissionApproval::class);
    }

    public function cooperativeContract(): HasOne
    {
        return $this->hasOne(CooperativeContract::class);
    }
}
