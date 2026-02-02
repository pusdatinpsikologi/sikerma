<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Permission;

class CreatePermissions extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $permissions = [
            'view-usulan',
            "edit-usulan",
            "view-kontrak-kerja-sama",
            "edit-kontrak-kerja-sama",
            "view-detil-kontrak-kerja-sama",
            "view-pelaksanaan",
            "edit-pelaksanaan",
            "view-pembayaran",
            "edit-pembayaran",
            "view-evaluasi",
            "edit-evaluasi",
            "view-hasil-evaluasi",
            "edit-hasil-evaluasi",
            "edit-staff",
            "edit-mitra",
            "view-mitra"
        ];

        foreach ($permissions as $permission) {
            $item = Permission::make([
                'name' => $permission,
            ]);
            $item->saveOrFail();
        }
    }
}
