<?php

namespace App\Repository;

use App\DTO\Request\UpdateUserDTO;
use App\Models\User;
use Illuminate\Http\Request;

class UserRepository
{
    /**
     * Create a new class instance.
     */
    public function __construct() {}

    public function getStaffAndCivitas(Request $request): array
    {
        return User::with(['partner', 'roles'])
            ->when($request, function ($query) use ($request) {
                if ($request->tab === 'staff') {
                    $query->whereHas('roles', function ($query) {
                        return $query->whereIn('name', ['admin', 'approver', 'supervisor']);
                    });
                }
                if ($request->tab === 'civitas') {
                    return $query->whereNotNull('NIP');
                }

                if ($request->search) {
                    $query->whereLike('name', '%' . $request->search . '%');
                }

                if ($request->filter) {
                    $query->whereHas('roles', function ($query) use ($request) {
                        $query->whereLike('name', '%' . $request->filter . '%');
                    });
                }
            })
            ->whereHas('roles', function ($query) {
                $query->whereIn('name', ['admin', 'approver', 'supervisor']);
            })
            ->select(
                'id',
                'app_id',
                'partner_id',
                'code',
                'name',
                'email',
                'phone_number',
                'occupation',
            )
            ->get()
            ->all();
    }

    public function getUserByID(string $app_id): User
    {
        return User::with(['partner', 'roles'])
            ->where('app_id', $app_id)
            ->select(
                'id',
                'app_id',
                'partner_id',
                'code',
                'name',
                'NIP',
                'NIM',
                'email',
                'phone_number',
                'occupation',
                'gender',
                'birthdate',
            )
            ->first();
    }

    public function updateUserByID(UpdateUserDTO $dto)
    {
        $user = User::whereCuid($dto->app_id)->first();
        $user->update([
            'name' => $dto->name,
            'email' => $dto->email,
            'phone_number' => $dto->phone_number,
            'occupation' => $dto->occupation,
            'gender' => $dto->gender,
            'birthdate' => $dto->birthdate,
            'updated_by' => auth()->guard('web')->user()->email,
        ]);
        return $user;
    }
}
