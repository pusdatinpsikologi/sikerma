<?php

namespace App\Repository;

use App\DTO\Request\UpdateUserDTO;
use App\Models\User;
use Illuminate\Http\Request;
use Spatie\Permission\Models\Role;

class UserRepository
{
    /**
     * Create a new class instance.
     */
    public function __construct() {}

    public function getStaffAndCivitas(Request $request)
    {
        return User::with(['partner', 'roles'])
            ->when($request, function ($query) use ($request) {
                if ($request->tab === 'staff') {
                    $query->whereHas('roles', function ($query) {
                        return $query->whereIn('name', ['admin', 'approver', 'supervisor', 'eksekutor']);
                    });
                }
                if ($request->tab === 'civitas') {
                    return $query->whereNotNull('NIP');
                }

                if ($request->search) {
                    $query->whereLike('name', '%' . $request->search . '%');
                }

                if ($request->filter && $request->filter !== 'semua peran') {
                    $query->whereHas('roles', function ($query) use ($request) {
                        $query->whereLike('name', '%' . $request->filter . '%');
                    });
                }
            })
            ->whereHas('roles', function ($query) {
                $query->whereIn('name', ['admin', 'approver', 'supervisor', 'eksekutor']);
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
            ->orderBy('id', 'desc')
            ->paginate(10, ['*'], 'page', $request->page);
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
        $selected_role = Role::where('name', strtolower($dto->role))->first();
        $user->roles()->sync([$selected_role->id]);

        $user->update([
            'name' => $dto->name,
            'phone_number' => $dto->phone_number,
            'occupation' => $dto->occupation,
            'gender' => $dto->gender,
            'birthdate' => $dto->birthdate,
            'updated_by' => auth()->guard('web')->user()->email,
        ]);
        return $user;
    }
}
