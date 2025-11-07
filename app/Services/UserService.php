<?php

namespace App\Services;

use App\DTO\Request\UpdateUserDTO;
use App\DTO\Response\ListUserDTO;
use App\DTO\Response\SingleUserDTO;
use App\Repository\UserRepository;

class UserService
{
    /**
     * Create a new class instance.
     */
    public function __construct(private readonly UserRepository $userRepository) {}

    public function getStaffAndCivitas(?string $tab): array
    {
        $users = $this->userRepository->getStaffAndCivitas($tab);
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
}
