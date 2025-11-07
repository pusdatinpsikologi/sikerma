<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;
use Parables\Cuid\GeneratesCuid;

class ActivityEvaluation extends Model
{
    use HasFactory, GeneratesCuid, SoftDeletes;

    public static function cuidColumn(): string
    {
        return 'app_id';
    }

    protected function casts(): array
    {
        return [
            'evaluator' => 'array',
            'reviews' => 'array',
        ];
    }

    protected $fillable = [
        'implementation_results',
        'evaluator',
        'reviews',
        'notes',
        'suggestions',
        'final_result',
        'created_by',
        'updated_by'
    ];

    public function activity(): BelongsTo
    {
        return $this->belongsTo(Activity::class, 'activity_id');
    }
}
