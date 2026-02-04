<?php

namespace App\Models;

// use Illuminate\Contracts\Auth\MustVerifyEmail;

use Illuminate\Database\Eloquent\Casts\Attribute;
use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\BelongsToMany;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Illuminate\Notifications\Notifiable;
use Parables\Cuid\GeneratesCuid;
use Spatie\Permission\Traits\HasRoles;

class User extends Authenticatable
{
    /** @use HasFactory<\Database\Factories\UserFactory> */
    use HasFactory, Notifiable, GeneratesCuid, HasRoles, SoftDeletes;

    public static function cuidColumn(): string
    {
        return 'app_id';
    }

    protected function role(): Attribute
    {
        return Attribute::make(
            get: function (?string $value) {
                switch ($value) {
                    case 'eksekutor_inisiator':
                        return 'Inisiator';
                    case 'eksekutor':
                        return 'Eksekutor';
                    case 'supervisor':
                        return 'Supervisor';
                    case 'approver':
                        return 'Approver';
                    default:
                        return 'Admin';
                }
            },
        );
    }

    /**
     * The attributes that are mass assignable.
     *
     * @var list<string>
     */
    protected $fillable = [
        'name',
        'code',
        'email',
        'phone_number',
        'password',
        'birthdate',
        'gender',
        'NIP',
        'NIM',
        'major',
        'faculty',
        'university',
        'auth_type',
        'email_verified_at',
        'occupation',
        'created_by',
        'updated_by'
    ];

    /**
     * The attributes that should be hidden for serialization.
     *
     * @var list<string>
     */
    protected $hidden = [
        'password',
        'remember_token',
    ];

    /**
     * Get the attributes that should be cast.
     *
     * @return array<string, string>
     */
    protected function casts(): array
    {
        return [
            'email_verified_at' => 'datetime',
            'password' => 'hashed',
        ];
    }

    public function partner(): BelongsTo
    {
        return $this->belongsTo(Partner::class, 'partner_id');
    }

    public function proposalSubmissions(): BelongsToMany
    {
        return $this->belongsToMany(ProposalSubmission::class, 'proposal_submission_accounts')
            ->using(ProposalSubmissionAccount::class)
            ->withPivot('status')
            ->withTimestamps();
    }

    public function proposalSubmissionPersonInCharges(): BelongsToMany
    {
        return $this->belongsToMany(ProposalSubmission::class, 'proposal_submission_person_in_charges')
            ->using(ProposalSubmissionPersonInCharge::class)
            ->withTimestamps();
    }

    public function cooperativeContracts(): BelongsToMany
    {
        return $this->belongsToMany(CooperativeContract::class, 'cooperative_contract_accounts')
            ->using(CooperativeContractAccount::class)
            ->withPivot('status', 'user_id', 'id')
            ->withTimestamps();
    }

    public function activityAccounts(): BelongsToMany
    {
        return $this->belongsToMany(Activity::class, 'activity_accounts')
            ->using(ActivityAccount::class)
            ->withTimestamps();
    }

    public function notifications(): BelongsToMany
    {
        return $this->belongsToMany(Notification::class, 'notifications_users')
            ->using(NotificationsUser::class)
            ->withPivot('id', 'app_id', 'read_at', 'created_at')
            ->withTimestamps();
    }
}
