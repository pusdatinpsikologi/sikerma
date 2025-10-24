<?php

namespace App\Models;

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

    protected $fillable = [
        'code',
        'cooperation_area',
        'cooperation_category',
        'submission_response_deadline',
        'cooperation_name',
        'cooperation_scope',
        'cooperation_period',
        'funding_sources',
        'cooperation_value',
        'documents',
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
