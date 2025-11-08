<?php

namespace App\Http\Controllers;

use App\DTO\Request\UpdateUserDTO;
use App\Services\PartnerService;
use App\Services\UserService;
use Illuminate\Http\Request;
use Inertia\Inertia;

class UserController extends Controller
{

    public function __construct(
        private readonly UserService $userService,
        private readonly PartnerService $partnerService
    ) {}

    public function getUsers(Request $request)
    {
        $users = $this->userService->getUsers($request->tab);
        return Inertia::render('actor/index', ['users' => $users]);
    }

    public function getUserByID()
    {
        $user_detail = $this->userService->getUserByID(auth()->guard('web')->user()->app_id);
        return Inertia::render('actor/detail', ['user_detail' => $user_detail]);
    }

    public function getPartnerByID(Request $request)
    {
        $partner = $this->partnerService->getPartnerByID($request->id);
        return Inertia::render('actor/partner-detail', ['partner' => $partner]);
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
