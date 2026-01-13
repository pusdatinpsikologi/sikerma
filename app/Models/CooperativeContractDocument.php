<?php

namespace App\Models;

use Carbon\Carbon;
use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;
use Parables\Cuid\GeneratesCuid;

class CooperativeContractDocument extends Model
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
                ->format('d M Y'),
        );
    }

    protected $fillable = [
        'version_name',
        'url',
        'url_preview',
        'notes',
        'name',
        'mime_type',
        'size',
        'status',
        'created_by',
        'updated_by',
    ];

    public function cooperativeContract(): BelongsTo
    {
        return $this->belongsTo(CooperativeContract::class, 'cooperative_contract_id');
    }
}
