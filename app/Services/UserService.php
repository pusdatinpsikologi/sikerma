<?php

namespace App\Services;

use App\DTO\Request\AddStaffDTO;
use App\DTO\Request\UpdateUserDTO;
use App\DTO\Response\AllPatnerDTO;
use App\DTO\Response\ListUserDTO;
use App\DTO\Response\PartnerProfileDTO;
use App\DTO\Response\SingleUserDTO;
use App\Events\InviteStaffEvent;
use App\Repository\PartnerRepository;
use App\Repository\UserRepository;
use Illuminate\Http\Request;

class UserService
{
    /**
     * Create a new class instance.
     */
    public function __construct(
        private readonly UserRepository $userRepository,
        private readonly PartnerRepository $partnerRepository
    ) {}

    public function getUsers(Request $request, $role): array
    {
        if ($request->tab == 'mitra' || $role === 'approver' || $role === 'supervisor') {
            $partners = $this->partnerRepository->getAllPartner($request);
            return AllPatnerDTO::fromCollection($partners);
        }
        $users = $this->userRepository->getStaffAndCivitas($request);

        return ListUserDTO::fromCollection($users);
    }

    public function getUserByID(string $app_id): SingleUserDTO
    {
        $user = $this->userRepository->getUserByID($app_id);
        return SingleUserDTO::fromModel($user);
    }

    public function updateUser(UpdateUserDTO $dto): SingleUserDTO
    {
        $user = $this->userRepository->updateUserByID($dto);
        return SingleUserDTO::fromModel($user);
    }

    public function createStaff(AddStaffDTO $dto): SingleUserDTO
    {
        $user = $this->userRepository->createStaff($dto);
        event(new InviteStaffEvent($user));
        return SingleUserDTO::fromModel($user);
    }

    public function getProfilPartnerByID(): PartnerProfileDTO
    {
        $loggedinUser = auth()->guard('web')->user();
        return PartnerProfileDTO::fromModel($loggedinUser);
    }

    public function updatePartner(array $request): PartnerProfileDTO
    {
        $loggedinUser = $this->partnerRepository->updatePartnerByID($request);
        return PartnerProfileDTO::fromModel($loggedinUser);
    }
}
