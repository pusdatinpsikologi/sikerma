<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Database\Eloquent\SoftDeletes;
use Parables\Cuid\GeneratesCuid;

class Project extends Model
{
    use HasFactory, GeneratesCuid, SoftDeletes;

    public static function cuidColumn(): string
    {
        return 'app_id';
    }

    protected $fillable = [
        'name',
        'start_date',
        'end_date',
        'status',
        'documentations',
        'created_by',
        'updated_by',
    ];

    public function cooperativeContract(): BelongsTo
    {
        return $this->belongsTo(CooperativeContract::class, 'cooperative_contract_id');
    }

    public function lists(): HasMany
    {
        return $this->hasMany(ProjectWorkList::class);
    }

    public function documentations(): HasMany
    {
        return $this->hasMany(ProjectDocumentation::class);
    }

    public function evaluation(): HasOne
    {
        return $this->hasOne(ProjectEvaluation::class);
    }
}
