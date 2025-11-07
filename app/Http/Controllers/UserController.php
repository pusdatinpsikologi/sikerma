<?php

namespace App\Http\Controllers;

use App\DTO\Request\UpdateUserDTO;
use App\Services\UserService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class UserController extends Controller
{

    public function __construct(private readonly UserService $userService) {}

    public function getStaffAndCivitas(Request $request)
    {
        $staff_and_civitas = $this->userService->getStaffAndCivitas($request->tab);
        return Inertia::render('actor/index', ['staff_and_civitas' => $staff_and_civitas]);
    }

    public function getUserByID(Request $request)
    {
        $user_detail = $this->userService->getUserByID($request->id);
        return Inertia::render('actor/detail', ['user_detail' => $user_detail]);
    }

    public function updateUser(Request $request)
    {
        $validatedRequest = $request->validate([
            'app_id' => 'required|string',
            'name' => 'required|string',
            'email' => 'required|string',
            'phone_number' => 'required|string',
            'occupation' => 'required|string',
            'gender' => 'required|string',
            'birthdate' => 'required|string',
        ]);
        $requestPayloadDTO = UpdateUserDTO::fromRequest($validatedRequest);
        return $this->userService->updateUser($requestPayloadDTO);
    }
}
