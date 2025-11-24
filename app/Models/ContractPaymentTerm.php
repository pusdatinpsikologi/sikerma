<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;
use Parables\Cuid\GeneratesCuid;

class ContractPaymentTerm extends Model
{
    use HasFactory, GeneratesCuid, SoftDeletes;

    public static function cuidColumn(): string
    {
        return 'app_id';
    }


    protected function status(): Attribute
    {
        return Attribute::make(
            get: function (?string $value) {
                switch ($value) {
                    case 'not paid':
                        return 'Belum Lunas';
                    case 'paid':
                        return 'Lunas';
                }
            },
        );
    }

    protected $fillable = [
        'name',
        'amount',
        'paid_amount',
        'proof_of_payment',
        'due_date',
        'status',
        'created_by',
        'updated_by',
    ];

    public function cooperativeContract(): BelongsTo
    {
        return $this->belongsTo(CooperativeContract::class, 'cooperative_contract_id');
    }
}
