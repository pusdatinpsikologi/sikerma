<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\Pivot;
use Parables\Cuid\GeneratesCuid;

class ProposalSubmissionPersonInCharge extends Pivot
{
    use HasFactory, GeneratesCuid;

    public static function cuidColumn(): string
    {
        return 'app_id';
    }

    protected $table = 'proposal_submission_person_in_charges';
    protected $fillable = [
        'created_by'
    ];
}
