<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\Relations\HasOne;
use Illuminate\Database\Eloquent\SoftDeletes;
use Parables\Cuid\GeneratesCuid;

class Activity extends Model
{
    use HasFactory, GeneratesCuid, SoftDeletes;

    public static function cuidColumn(): string
    {
        return 'app_id';
    }

    protected $fillable = [
        'code',
        'name',
        'start_date',
        'end_date',
        'status',
        'implementation_results',
        'created_by',
        'updated_by',
    ];

    public function cooperativeContract(): BelongsTo
    {
        return $this->belongsTo(CooperativeContract::class, 'cooperative_contract_id');
    }

    public function users(): BelongsToMany
    {
        return $this->belongsToMany(User::class, 'activity_accounts')
            ->using(ActivityAccount::class)
            ->withPivot('status')
            ->withTimestamps();
    }

    public function lists(): HasMany
    {
        return $this->hasMany(ActivityWorkList::class)->orderBy('id', 'asc');
    }

    public function documentations(): HasMany
    {
        return $this->hasMany(ActivityDocumentation::class);
    }

    public function evaluation(): HasOne
    {
        return $this->hasOne(ActivityEvaluation::class);
    }

    public function partner(): BelongsTo
    {
        return $this->belongsTo(Partner::class, 'partner_id');
    }
}
