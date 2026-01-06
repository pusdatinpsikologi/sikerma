<?php

namespace Database\Seeders;

use App\Models\Partner;
use App\Models\User;
use App\Services\UtilService;
use Carbon\Carbon;
use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;
use Spatie\Permission\Models\Role;

class CreateAccounts extends Seeder
{
    public function __construct(private readonly UtilService $utilService) {}
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // $this->createSuperAdmin();
        // $this->createCivitasInisiatorForSSO();
        $this->createCivitasInisiator();
        $this->createPartnerInisiator();
        $this->createApprover();
    }


    public function createSuperAdmin()
    {
        $user = User::create([
            'code' => $this->utilService->generateUniqueCode(),
            'name' => "Super Admin",
            'email' => "ssuuperaaddmminnacc@gmail.com",
            'password' => bcrypt('12345678'),
            'email_verified_at' => now(),
            'gender' => "Laki-laki",
            'occupation' => "Admin",
            'birthdate' => Carbon::parse('1995-01-01')->setTimezone('Asia/Jakarta')->setTime(0, 0, 0),
            'created_by' => 'System',
        ]);

        $role = Role::findByName('admin');
        $permissions = [
            Permission::findByName('edit-usulan'),
            Permission::findByName('edit-kontrak-kerja-sama'),
            Permission::findByName('view-detil-kontrak-kerja-sama'),
            Permission::findByName('edit-pelaksanaan'),
            Permission::findByName('edit-pembayaran'),
            Permission::findByName('edit-evaluasi'),
            Permission::findByName('edit-hasil-evaluasi'),
            Permission::findByName('edit-staff'),
            Permission::findByName('edit-mitra')
        ];
        foreach ($permissions as $permission) {
            $role->givePermissionTo($permission);
        }
        $user->assignRole($role);
    }

    public function createCivitasInisiatorForSSO()
    {
        $user = User::create([
            'code' => $this->utilService->generateUniqueCode(),
            'name' => "WAHYUNINGSIH ANDARIYANTI",
            'email' => "wahyuningsih.andariyanti@ui.ac.id",
            'password' => bcrypt('12345678'),
            'email_verified_at' => now(),
            'gender' => "Wanita",
            'occupation' => "Civitas",
            'birthdate' => Carbon::parse('1995-01-01')->setTimezone('Asia/Jakarta')->setTime(0, 0, 0),
            'created_by' => 'System',
        ]);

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
        $user->assignRole($role);
    }

    public function createCivitasInisiator()
    {
        $user = User::create([
            'code' => $this->utilService->generateUniqueCode(),
            'name' => "Civitas Inisiator",
            'email' => "holidee.official@gmail.com ",
            'password' => bcrypt('12345678'),
            'email_verified_at' => now(),
            'gender' => "Laki-laki",
            'occupation' => "Civitas",
            'birthdate' => Carbon::parse('1995-01-01')->setTimezone('Asia/Jakarta')->setTime(0, 0, 0),
            'created_by' => 'System',
        ]);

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
        $user->assignRole($role);
    }

    public function createPartnerInisiator()
    {
        $user = User::create([
            'code' => $this->utilService->generateUniqueCode(),
            'name' => "Mitra Inisiator",
            'email' => "emilia@monsterdata.asia",
            'password' => bcrypt('12345678'),
            'email_verified_at' => now(),
            'gender' => "Laki-laki",
            'occupation' => "Mitra",
            'birthdate' => Carbon::parse('1996-01-01')->setTimezone('Asia/Jakarta')->setTime(0, 0, 0),
            'created_by' => 'System',
        ]);

        $newPartner = Partner::create([
            'code' => $this->utilService->generateUniqueCode(),
            'category' => "Swasta",
            'name' => "First Mitra",
            'address' => "Jl. Raya Kampus UI No. 1",
            'created_by' => $user->email,
        ]);
        $user->partner()->associate($newPartner->id);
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
        $user->assignRole($role);
        $user->save();
    }

    public function createApprover()
    {
        $user = User::create([
            'code' => $this->utilService->generateUniqueCode(),
            'name' => "Approver",
            'email' => "emiliaregar@gmail.com",
            'password' => bcrypt('12345678'),
            'email_verified_at' => now(),
            'gender' => "Laki-laki",
            'occupation' => "Approver",
            'birthdate' => Carbon::parse('1980-01-01')->setTimezone('Asia/Jakarta')->setTime(0, 0, 0),
            'created_by' => 'System',
        ]);

        $role = Role::findByName('approver');
        $permissions = [
            Permission::findByName('edit-usulan'),
            Permission::findByName('edit-kontrak-kerja-sama'),
            Permission::findByName('view-detil-kontrak-kerja-sama'),
            Permission::findByName('edit-pelaksanaan'),
            Permission::findByName('edit-pembayaran'),
            Permission::findByName('view-evaluasi'),
            Permission::findByName('edit-evaluasi'),
            Permission::findByName('view-hasil-evaluasi'),
            Permission::findByName('edit-hasil-evaluasi'),
            Permission::findByName('edit-mitra')
        ];
        foreach ($permissions as $permission) {
            $role->givePermissionTo($permission);
        }
        $user->assignRole($role);
    }
}
