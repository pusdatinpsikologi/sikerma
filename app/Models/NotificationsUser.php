<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\Pivot;
use Parables\Cuid\GeneratesCuid;

class NotificationsUser extends Pivot
{
    use HasFactory, GeneratesCuid;

    public static function cuidColumn(): string
    {
        return 'app_id';
    }

    protected $table = 'notifications_users';
    protected $fillable = [
        'read_at',
        'created_by',
    ];
}
