<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use Illuminate\Database\Eloquent\SoftDeletes;
use Parables\Cuid\GeneratesCuid;

class Partner extends Model
{
    use HasFactory, GeneratesCuid, SoftDeletes;

    public static function cuidColumn(): string
    {
        return 'app_id';
    }

    protected $casts = [
        'metadata' => 'array',
    ];

    protected $fillable = [
        'code',
        'category',
        'name',
        'address',
        'rating',
        'rating_description',
        'logo',
        'metadata',
        'is_verified',
        'created_by',
        'updated_by',
    ];

    public function users(): HasMany
    {
        return $this->hasMany(User::class);
    }

    public function activities(): HasMany
    {
        return $this->hasMany(Activity::class);
    }

    public function listOfDocuments(): HasMany
    {
        return $this->hasMany(PartnerDocument::class);
    }
}
