<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Parables\Cuid\GeneratesCuid;

class CooperativeContractApproval extends Model
{
    use HasFactory, GeneratesCuid;

    public static function cuidColumn(): string
    {
        return 'app_id';
    }

    protected $fillable = [
        'approver_division',
        'approver_id',
        'approver_email',
        'status',
        'notes',
        'created_by',
    ];

    public function cooperativeContract(): BelongsTo
    {
        return $this->belongsTo(CooperativeContract::class, 'cooperative_contract_id');
    }
}
