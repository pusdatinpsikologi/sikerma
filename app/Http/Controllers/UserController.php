<?php

namespace App\Http\Controllers;

use App\DTO\Request\UpdateUserDTO;
use App\Exports\PartnerRatingExport;
use App\Services\PartnerService;
use App\Services\UserService;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Maatwebsite\Excel\Facades\Excel;

class UserController extends Controller
{

    public function __construct(
        private readonly UserService $userService,
        private readonly PartnerService $partnerService
    ) {}

    public function getUsers(Request $request)
    {
        $users = $this->userService->getUsers($request);
        return Inertia::render('actor/index', [
            'userTab' => $request->tab ?? 'staff',
            'users' => fn() => $users
        ]);
    }

    public function getUserByID(Request $request)
    {
        $user_detail = $this->userService->getUserByID($request->id);
        return Inertia::render('actor/detail', ['user_detail' => fn() => $user_detail]);
    }

    public function getPartnerByID(Request $request)
    {
        $partner = $this->partnerService->getPartnerByID($request->id);
        return Inertia::render('actor/partner-detail', ['partner' => fn() => $partner]);
    }

    public function updateUser(Request $request)
    {
        $validatedRequest = $request->validate([
            'app_id' => 'required|string',
            'name' => 'required|string',
            'phone_number' => 'required|string',
            'occupation' => 'required|string',
            'gender' => 'required|string',
            'birthdate' => 'required|string',
            'role' => 'nullable|string',
        ]);
        $requestPayloadDTO = UpdateUserDTO::fromRequest($validatedRequest);
        $this->userService->updateUser($requestPayloadDTO);
        return to_route('users');
    }

    public function downloadPartnerRating()
    {
        return Excel::download(new PartnerRatingExport, 'nilai-mitra.xlsx');
    }
}
