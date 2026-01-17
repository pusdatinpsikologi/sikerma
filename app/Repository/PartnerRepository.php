<?php

namespace App\Repository;

use App\DTO\Request\AddPartnerDTO;
use App\DTO\Request\AddPICDTO;
use App\Models\Partner;
use App\Models\User;
use App\Services\UtilService;
use Illuminate\Http\Request;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

class PartnerRepository
{
    public function __construct(private readonly UtilService $util) {}

    public function insertPartner(AddPartnerDTO $dto): Partner
    {
        $creator = auth()->guard('web')->user();
        $newPartner = Partner::create([
            'code' => $this->util->generateUniqueCode(),
            'category' => $dto->category,
            'name' => $dto->name,
            'address' => $dto->address,
            'created_by' => $creator->email,
            'logo' => $dto->partner_logo !== null ? $dto->partner_logo['url'] : null,
        ]);

        $partnerAccount = User::create([
            'code' => $this->util->generateUniqueCode(),
            'name' => $dto->pic_name,
            'occupation' => $dto->pic_occupation,
            'email' => $dto->email,
            'password' => bcrypt('12345678'),
            'phone_number' => $dto->pic_phone_number,
            'created_by' => $creator->email,
        ]);

        $partnerAccount->partner()->associate($newPartner->id);
        $role = Role::findByName('inisiator_eksekutor');
        $permissions = [
            Permission::findByName('edit-usulan'),
            Permission::findByName('edit-kontrak-kerja-sama'),
            Permission::findByName('view-detil-kontrak-kerja-sama'),
            Permission::findByName('edit-pelaksanaan'),
            Permission::findByName('view-pembayaran')
        ];
        foreach ($permissions as $permission) {
            $role->givePermissionTo($permission);
        }
        $partnerAccount->assignRole($role);
        $partnerAccount->save();
        return $newPartner;
    }

    public function getListofPartnerForDropdown(?string $category, ?string $search): array
    {
        return Partner::with(['users' => function ($query) {
            $query->select('id', 'app_id', 'name', 'email', 'phone_number', 'occupation', 'partner_id');
        }])
            ->where('category', $category)
            ->when($search, function ($query) use ($search) {
                $query->whereLike('name', '%' . $search . '%');
            })
            ->select('id', 'app_id', 'name')
            ->get()
            ->all();
    }

    public function getAllPartner(Request $request)
    {
        return Partner::with('activities')
            ->when($request->search, function ($query) use ($request) {
                $query->whereLike('name', '%' . $request->search . '%');
            })
            ->when($request->filter, function ($query) use ($request) {
                $query->where('rating_description', $request->filter);
            })
            ->select(
                'id',
                'app_id',
                'code',
                'name',
                'category',
                'address',
                'rating',
                'logo'
            )
            ->orderBy('id', 'desc')
            ->paginate(10, ['*'], 'page', $request->page);
    }

    public function getPartnerByID(string $app_id): Partner
    {
        return Partner::with(['activities.cooperativeContract', 'activities.lists', 'activities.evaluation'])
            ->where('app_id', $app_id)
            ->select(
                'id',
                'app_id',
                'code',
                'name',
                'category',
                'address',
                'rating',
                'logo'
            )
            ->first();
    }

    public function getAllPIC(?string $partner_id): ?array
    {
        if (!$partner_id) {
            return null;
        }

        $partnerID = Partner::whereCuid($partner_id)->first()->id;
        return User::with('partner')
            ->where('partner_id', $partnerID)
            ->select(
                'id',
                'app_id',
                'name',
                'email',
                'phone_number',
                'occupation',
                'partner_id'
            )
            ->get()
            ->all();
    }

    public function insertPIC(AddPICDTO $dto): User
    {
        $creator = auth()->guard('web')->user();
        $partner = Partner::whereCuid($dto->partner_id)->first();
        $newPIC = User::create([
            'code' => $this->util->generateUniqueCode(),
            'name' => $dto->name,
            'email' => $dto->email,
            'password' => bcrypt('12345678'),
            'occupation' => $dto->occupation,
            'phone_number' => $dto->phone_number,
            'created_by' => $creator->email,
        ]);

        $newPIC->partner()->associate($partner->id);

        $role = Role::findByName('eksekutor');
        $permissions = [
            Permission::findByName('view-usulan'),
            Permission::findByName('edit-kontrak-kerja-sama'),
            Permission::findByName('view-detil-kontrak-kerja-sama'),
            Permission::findByName('edit-pelaksanaan'),
            Permission::findByName('view-pembayaran')
        ];
        foreach ($permissions as $permission) {
            $role->givePermissionTo($permission);
        }
        $newPIC->assignRole($role);
        $newPIC->save();
        return $newPIC;
    }
}
