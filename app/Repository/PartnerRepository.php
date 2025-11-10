<?php

namespace App\Repository;

use App\DTO\Request\AddPartnerDTO;
use App\Models\Partner;
use App\Models\User;
use App\Services\UtilService;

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
        $partnerAccount->save();
        return $newPartner;
    }

    public function getListofPartnerForDropdown(?string $search): array
    {
        return Partner::with(['users' => function ($query) {
            $query->select('id', 'app_id', 'name', 'email', 'phone_number', 'occupation', 'partner_id');
        }])
            ->when($search, function ($query) use ($search) {
                $query->whereLike('name', '%' . $search . '%');
            })
            ->select('id', 'app_id', 'name')
            ->get()
            ->all();
    }

    public function getAllPartner(): array
    {
        return Partner::with('activities')
            ->select(
                'id',
                'app_id',
                'code',
                'name',
                'category',
                'address',
            )
            ->get()
            ->all();
    }

    public function getPartnerByID(string $app_id): Partner
    {
        return Partner::with('activities')
            ->where('app_id', $app_id)
            ->select(
                'id',
                'app_id',
                'code',
                'name',
                'category',
                'address',
            )
            ->first();
    }
}
