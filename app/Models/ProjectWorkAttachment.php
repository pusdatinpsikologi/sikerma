<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\SoftDeletes;
use Parables\Cuid\GeneratesCuid;

class ProjectWorkAttachment extends Model
{
    use HasFactory, GeneratesCuid, SoftDeletes;

    public static function cuidColumn(): string
    {
        return 'app_id';
    }

    protected $fillable = [
        'file_name',
        'mime_type',
        'size',
        'url',
        'created_by',
        'updated_by',
    ];

    public function projectWorkList(): BelongsTo
    {
        return $this->belongsTo(ProjectWorkList::class, 'project_work_list_id');
    }
}
