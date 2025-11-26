<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;
use Parables\Cuid\GeneratesCuid;

class ProposalSubmissionDocument extends Model
{
    use HasFactory, GeneratesCuid, SoftDeletes;

    public static function cuidColumn(): string
    {
        return 'app_id';
    }

    protected $fillable = [
        'name',
        'mime_type',
        'size',
        'url',
        'type',
        'created_by',
        'updated_by',
    ];

    public function proposalSubmission(): BelongsTo
    {
        return $this->belongsTo(ProposalSubmission::class, 'proposal_submission_id');
    }
}
