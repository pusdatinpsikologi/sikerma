<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Spatie\Permission\Models\Role;

class CreateRoles extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $roles = [
            "admin",
            "inisiator_eksekutor",
            "eksekutor",
            "approver",
            "supervisor",
        ];

        foreach ($roles as $role) {
            $item = Role::make([
                'name' => $role,
            ]);
            $item->saveOrFail();
        }
    }
}
