<?php

namespace App\Repository;

use App\DTO\Request\AddPartnerDTO;
use App\DTO\Request\AddPICDTO;
use App\Models\Partner;
use App\Models\PartnerDocument;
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

        $metadata = null;

        if ($dto->category === 'Individu') {
            $metadata = (object)[
                'nik' => '',
                'dasar_bertindak' => '',

            ];
        }

        if ($dto->category === 'PT (Perseroan Terbatas)') {
            $metadata = (object)[
                'nama_direktur_atau_pejabat' => '',
                'dasar_kewenangan_bertindak' => '',
                'nama_notaris_akta_pendirian' => '',
                'kedudukan_pendirian' => '',
                'nomor_akta_pendirian'    => '',
                'tanggal_akta_pendirian' => '',
                'nomor_sk_ahu' => '',
                'tanggal_sk_ahu' => '',
                'nama_notaris_akta_perubahan' => '',
                'kedudukan_perubahan' => '',
                'nomor_akta_perubahan'    => '',
                'tanggal_akta_perubahan' => '',
                'nomor_sk_ahu_pengesahan' => '',
                'tanggal_sk_ahu_pengesahan' => '',
                'pejabat_bertindak' => '',
            ];
        }

        if ($dto->category === 'Universitas/Perguruan Tinggi') {
            $metadata = (object)[
                'nama_institusi' => '',
                'nama_pejabat' => '',
                'dasar_kewenangan_bertindak' => '',
                'dasar_hukum_pendirian' => '',
            ];
        }

        if ($dto->category === 'Kementerian/Lembaga Pemerintah') {
            $metadata = (object)[
                'nama_institusi' => '',
                'nama_pejabat_penandatangan' => '',
                'dasar_kewenangan_bertindak' => '',
                'dasar_pembentukan_kl' => '',
            ];
        }

        if ($dto->category === 'Yayasan') {
            $metadata = (object)[
                'nama_yayasan' => '',
                'nama_pengurus_yayasan' => '',
                'nomor_akta_pendirian' => '',
                'tanggal_akta_pendirian' => '',
                'nomor_sk_ahu_pengesahan' => '',
                'tanggal_sk_ahu_pengesahan' => '',
                'nomor_akta_perubahan' => '',
                'tanggal_akta_perubahan' => '',
            ];
        }

        if ($dto->category === 'NGO/BUMN/Asing') {
            $metadata = (object)[
                'nama_pejabat_penandatangan' => '',
            ];
        }

        $newPartner = Partner::create([
            'code' => $this->util->generateUniqueCode(),
            'category' => $dto->category,
            'name' => $dto->name,
            'address' => $dto->address,
            'created_by' => $creator->email,
            'logo' => $dto->partner_logo !== null ? $dto->partner_logo['url'] : null,
            'metadata' => $metadata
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
            ->whereHas('users')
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
                'logo',
                'is_verified'
            )
            ->orderBy('id', 'desc')
            ->paginate(12, ['*'], 'page', $request->page);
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
                'logo',
                'is_verified',
                'metadata'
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
        $picAmount = $partner->users->count();

        $newPIC = User::create([
            'code' => $this->util->generateUniqueCode(),
            'name' => $dto->name,
            'email' => $dto->email,
            'password' => bcrypt('12345678'),
            'occupation' => $dto->occupation,
            'phone_number' => $dto->phone_number,
            'auth_type' => 'Gmail',
            'created_by' => $creator->email,
        ]);

        $newPIC->partner()->associate($partner->id);


        if ($picAmount === 0) {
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
            $newPIC->assignRole($role);
            $newPIC->save();
        }

        if ($picAmount > 0) {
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
        }

        return $newPIC;
    }


    public function updatePartnerByID(array $request)
    {
        $loggedinUser = auth()->guard('web')->user();
        $partner = $loggedinUser->partner;
        $category = $partner->category;

        if (count($request['attachments']) >= 0) {
            // delete existing attachment
            $existingAttachment = $partner->listOfDocuments->where('type', 'attachment')->all();
            if ($existingAttachment) {
                foreach ($existingAttachment as $attachment) {
                    $attachment->delete();
                }
            }

            if (count($request['attachments']) > 0) {
                // then re-create
                foreach ($request['attachments'] as $attachment) {
                    $newAttachment = PartnerDocument::create([
                        'version_name' => 'versi 1',
                        'name' => $attachment['name'],
                        'mime_type' => $attachment['mime_type'],
                        'size' => $attachment['size'],
                        'url' => $attachment['url'],
                        'type' => 'attachment',
                        'created_by' => $loggedinUser->email,

                    ]);
                    $newAttachment->partner()->associate($partner->id);
                    $newAttachment->save();
                }
            }
        }

        if ($category === 'Individu') {
            $metadata = $partner->metadata;
            $metadata["nik"] = $request['nik'];
            $metadata["dasar_bertindak"] = $request['dasar_bertindak'];

            $partner->update([
                'name' => $request['name'],
                'address' => $request['address'],
                'metadata' => $metadata
            ]);

            if ($partner->is_verified === false) {
                $partner->update(['is_verified' => true]);
            }

            if (isset($request['partner_logo'])  && gettype($request['partner_logo']) !== 'string') {
                $partner->update([
                    'logo' => $request['partner_logo']['url'],
                ]);
            }

            $loggedinUser->update([
                'name' => $request['pic_name'],
                'occupation' => $request['pic_occupation'],
                'phone_number' => $request['pic_phone_number'],
            ]);
            return $loggedinUser;
        }

        if ($category === 'PT (Perseroan Terbatas)') {
            $metadata = $partner->metadata;
            $metadata["nama_direktur_atau_pejabat"] = $request['nama_direktur_atau_pejabat'];
            $metadata["dasar_kewenangan_bertindak"] = $request['dasar_kewenangan_bertindak'];
            $metadata["nama_notaris_akta_pendirian"] = $request['nama_notaris_akta_pendirian'];
            $metadata["kedudukan_pendirian"] = $request['kedudukan_pendirian'];
            $metadata["nomor_akta_pendirian"] = $request['nomor_akta_pendirian'];
            $metadata["tanggal_akta_pendirian"] = $request['tanggal_akta_pendirian'];
            $metadata["nomor_sk_ahu"] = $request['nomor_sk_ahu'];
            $metadata["tanggal_sk_ahu"] = $request['tanggal_sk_ahu'];
            $metadata["nama_notaris_akta_perubahan"] = $request['nama_notaris_akta_perubahan'];
            $metadata["kedudukan_perubahan"] = $request['kedudukan_perubahan'];
            $metadata["nomor_akta_perubahan"] = $request['nomor_akta_perubahan'];
            $metadata["tanggal_akta_perubahan"] = $request['tanggal_akta_perubahan'];
            $metadata["nomor_sk_ahu_pengesahan"] = $request['nomor_sk_ahu_pengesahan'];
            $metadata["tanggal_sk_ahu_pengesahan"] = $request['tanggal_sk_ahu_pengesahan'];
            $metadata["pejabat_bertindak"] = $request['pejabat_bertindak'];

            $partner->update([
                'name' => $request['name'],
                'address' => $request['address'],
                'metadata' => $metadata,
                'updated_by' => $loggedinUser->email,
            ]);

            if ($partner->is_verified === false) {
                $partner->update(['is_verified' => true]);
            }

            if (isset($request['partner_logo'])  && gettype($request['partner_logo']) !== 'string') {
                $partner->update([
                    'logo' => $request['partner_logo']['url'],
                ]);
            }

            $loggedinUser->update([
                'name' => $request['pic_name'],
                'occupation' => $request['pic_occupation'],
                'phone_number' => $request['pic_phone_number'],
            ]);
            return $loggedinUser;
        }

        if ($category === 'Universitas/Perguruan Tinggi') {
            $metadata = $partner->metadata;
            $metadata["nama_institusi"] = $request['nama_institusi'];
            $metadata["nama_pejabat"] = $request['nama_pejabat'];
            $metadata["dasar_kewenangan_bertindak"] = $request['dasar_kewenangan_bertindak'];
            $metadata["dasar_hukum_pendirian"] = $request['dasar_hukum_pendirian'];

            $partner->update([
                'name' => $request['name'],
                'address' => $request['address'],
                'metadata' => $metadata
            ]);

            if ($partner->is_verified === false) {
                $partner->update(['is_verified' => true]);
            }

            if (isset($request['partner_logo'])  && gettype($request['partner_logo']) !== 'string') {
                $partner->update([
                    'logo' => $request['partner_logo']['url'],
                ]);
            }

            $loggedinUser->update([
                'name' => $request['pic_name'],
                'occupation' => $request['pic_occupation'],
                'phone_number' => $request['pic_phone_number'],
            ]);
            return $loggedinUser;
        }

        if ($category === 'Kementerian/Lembaga Pemerintah') {
            $metadata = $partner->metadata;
            $metadata["nama_institusi"] = $request['nama_institusi'];
            $metadata["nama_pejabat_penandatangan"] = $request['nama_pejabat_penandatangan'];
            $metadata["dasar_kewenangan_bertindak"] = $request['dasar_kewenangan_bertindak'];
            $metadata["dasar_pembentukan_kl"] = $request['dasar_pembentukan_kl'];

            $partner->update([
                'name' => $request['name'],
                'address' => $request['address'],
                'metadata' => $metadata
            ]);

            if ($partner->is_verified === false) {
                $partner->update(['is_verified' => true]);
            }

            if (isset($request['partner_logo'])  && gettype($request['partner_logo']) !== 'string') {
                $partner->update([
                    'logo' => $request['partner_logo']['url'],
                ]);
            }

            $loggedinUser->update([
                'name' => $request['pic_name'],
                'occupation' => $request['pic_occupation'],
                'phone_number' => $request['pic_phone_number'],
            ]);
            return $loggedinUser;
        }

        if ($category === 'Yayasan') {
            $metadata = $partner->metadata;
            $metadata["nama_yayasan"] = $request['nama_yayasan'];
            $metadata["nama_pengurus_yayasan"] = $request['nama_pengurus_yayasan'];
            $metadata["nomor_akta_pendirian"] = $request['nomor_akta_pendirian'];
            $metadata["tanggal_akta_pendirian"] = $request['tanggal_akta_pendirian'];
            $metadata["nomor_sk_ahu_pengesahan"] = $request['nomor_sk_ahu_pengesahan'];
            $metadata["tanggal_sk_ahu_pengesahan"] = $request['tanggal_sk_ahu_pengesahan'];
            $metadata["nomor_akta_perubahan"] = $request['nomor_akta_perubahan'];
            $metadata["tanggal_akta_perubahan"] = $request['tanggal_akta_perubahan'];

            $partner->update([
                'name' => $request['name'],
                'address' => $request['address'],
                'metadata' => $metadata
            ]);

            if ($partner->is_verified === false) {
                $partner->update(['is_verified' => true]);
            }

            if (isset($request['partner_logo'])  && gettype($request['partner_logo']) !== 'string') {
                $partner->update([
                    'logo' => $request['partner_logo']['url'],
                ]);
            }

            $loggedinUser->update([
                'name' => $request['pic_name'],
                'occupation' => $request['pic_occupation'],
                'phone_number' => $request['pic_phone_number'],
            ]);
            return $loggedinUser;
        }

        if ($category === 'NGO/BUMN/Asing') {
            $metadata = $partner->metadata;
            $metadata["nama_pejabat_penandatangan"] = $request['nama_pejabat_penandatangan'];

            $partner->update([
                'name' => $request['name'],
                'address' => $request['address'],
                'metadata' => $metadata
            ]);

            if ($partner->is_verified === false) {
                $partner->update(['is_verified' => true]);
            }

            if (isset($request['partner_logo'])  && gettype($request['partner_logo']) !== 'string') {
                $partner->update([
                    'logo' => $request['partner_logo']['url'],
                ]);
            }

            $loggedinUser->update([
                'name' => $request['pic_name'],
                'occupation' => $request['pic_occupation'],
                'phone_number' => $request['pic_phone_number'],
            ]);
            return $loggedinUser;
        }
    }

    public function deleteUser(string $id, ?string $partner_id)
    {
        $user = User::where('app_id', $id)->first();
        $user->update([
            'email' => $user->email . '_deleted_' . now(),
            'email_verified_at' => null,
            'phone_number' => $user->phone_number . '_deleted_' . now(),
        ]);
        $user->delete();


        if ($partner_id) {
            $partner = Partner::where('app_id', $partner_id)->first();
            $picAmount = $partner->users->count();
            if ($picAmount === 1) {
                $selected_role = Role::where('name', 'inisiator_eksekutor')->first();
                $partner->users->first()->roles()->sync([$selected_role->id]);
            }
        }
    }
}
