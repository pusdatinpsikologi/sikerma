<?php

namespace App\Repository;

use App\DTO\Request\AddStaffDTO;
use App\DTO\Request\UpdateUserDTO;
use App\Models\User;
use App\Services\UtilService;
use Illuminate\Http\Request;
use Spatie\Permission\Models\Role;

class UserRepository
{
    /**
     * Create a new class instance.
     */
    public function __construct(private readonly UtilService $utilService) {}

    public function getStaffAndCivitas(Request $request)
    {
        return User::with(['partner', 'roles'])
            ->when($request, function ($query) use ($request) {
                if ($request->tab === 'staff' || $request->tab === null) {
                    $query->whereHas('roles', function ($query) {
                        $query->whereIn('name', ['admin', 'approver', 'supervisor', 'eksekutor']);
                    });
                }
                if ($request->tab === 'civitas') {
                    $query->where('auth_type', 'SSO');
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

    public function createStaff(AddStaffDTO $dto): User
    {
        $role = null;
        if ($dto->role === 'Eksekutor + Inisiator') {
            $role = 'inisiator_eksekutor';
        } else {
            $role = $dto->role;
        }

        $selected_role = Role::where('name', strtolower($role))->first();
        $auth_type = str_contains($dto->email, '@ui.ac.id') ? 'SSO' : 'Gmail';

        $creator = auth()->guard('web')->user();
        $user = User::create([
            'name' => $dto->name,
            'code' => $this->utilService->generateUniqueCode(),
            'email' => $dto->email,
            'occupation' => $dto->occupation,
            'password' => bcrypt('12345678'),
            'gender' => $dto->gender,
            'birthdate' => $dto->birthdate,
            'phone_number' => $dto->phone_number,
            'auth_type' => $auth_type,
            'created_by' => $creator->email,
        ]);

        $user->roles()->attach([$selected_role->id]);
        $user->save();
        return $user;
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
